import { createClient, getAllCookies } from '@/utils/supabase/server'
import type { NextAuthOptions, Session } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const cookieHeader = getAllCookies()
        const client = createClient(cookieHeader)

        if (!credentials) {
          return null
        }

        const { email, password } = credentials

        const { data: user, error: loginError } =
          await client.auth.signInWithPassword({
            email,
            password,
          })

        if (loginError) {
          throw new Error('invalid credentials')
        }

        if (!user?.user) {
          throw new Error('invalid credentials')
        }

        const { data: userData, error: userError } = await client
          .from('users')
          .select('timedout_until')
          .eq('id', user.user.id)
          .single()

        if (!userError && userData?.timedout_until) {
          const currentTime = new Date()
          const timeoutTime = new Date(userData.timedout_until as string)

          if (currentTime < timeoutTime) {
            await client.auth.signOut()
            throw new Error(`TIMEDOUT:${userData.timedout_until}`)
          }
        }

        return user.user
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    session({ session, token }) {
      if (token) {
        session.user = {
          ...session.user,
          id: token.id as string,
          first_name: token.first_name as string,
          last_name: token.last_name as string,
          img: token.img as string,
          role: token.role as string,
          timedout_until: token.timedout_until as string | null,
        }
      }

      return session
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.email = user.email

        // Fetch additional user data from database and cache in token
        const cookieHeader = getAllCookies()
        const client = createClient(cookieHeader)

        const { data: userData, error } = await client
          .from('users')
          .select('id, first_name, last_name, email, img, role, timedout_until')
          .eq('email', user.email)
          .single()

        if (!error && userData) {
          token.first_name = userData.first_name
          token.last_name = userData.last_name
          token.img = userData.img
          token.role = userData.role
          token.timedout_until = userData.timedout_until
        }
      }

      if (trigger === 'update' && (session as Session)?.user) {
        const typedSession = session as Session
        if (typedSession.user.img !== undefined) {
          token.img = typedSession.user.img
        }
        if (typedSession.user.first_name !== undefined) {
          token.first_name = typedSession.user.first_name
        }
        if (typedSession.user.last_name !== undefined) {
          token.last_name = typedSession.user.last_name
        }
      }

      return token
    },
  },
  events: {
    async signOut({ token }) {
      if (token?.email) {
        try {
          const cookieHeader = getAllCookies()
          const client = createClient(cookieHeader)
          await client.auth.signOut()
        } catch (error) {
          console.error('Error signing out from Supabase:', error)
        }
      }
    },
  },
}

declare module 'next-auth' {
  interface Session {
    user: {
      id?: string
      email?: string
      name?: string
      image?: string
      first_name?: string
      last_name?: string
      img?: string
      role?: string
      timedout_until: string | null
    }
  }
}
