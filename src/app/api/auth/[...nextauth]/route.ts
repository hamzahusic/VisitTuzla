import { createClient, getAllCookies } from '@/utils/supabase/server'
import NextAuth, { type NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

interface Credentials {
  email: string
  password: string
}

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials: Credentials | undefined) {
        const cookieHeader = getAllCookies()
        const client = createClient(cookieHeader)

        if (!credentials) {
          return null
        }

        const { email, password } = credentials

        const { data: user, error } = await client.auth.signInWithPassword({
          email,
          password,
        })

        if (error) {
          console.error('Supabase sign in error:', error)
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
  pages: {
    signIn: '/login',
  },
}

const authHandler = NextAuth(authOptions)

export { authHandler as GET, authHandler as POST }
