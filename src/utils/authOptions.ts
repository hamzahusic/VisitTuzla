import { createClient, getAllCookies } from '@/utils/supabase/server'
import type { NextAuthOptions } from 'next-auth'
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
          console.error('Supabase sign in error:', loginError)
          return null
        }

        if (!user) {
          return null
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
    async session({ session, token }) {
      const cookieHeader = getAllCookies()
      const client = createClient(cookieHeader)

      const { data: userData } = await client
        .from('users')
        .select('id, first_name, last_name, email, img')
        .eq('email', token.email)

      if (userData) {
        session.user = {
          ...session.user,
          id: userData[0]?.id as string,
          first_name: userData[0]?.first_name as string,
          last_name: userData[0]?.last_name as string,
          img: userData[0]?.img as string,
        }
      }

      return session
    },
    // Removed 'async' keyword since no await is used
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      return token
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
    }
  }
}
