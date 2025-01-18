import { createClient, getAllCookies } from '@/utils/supabase/server'
import NextAuth from 'next-auth'
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, req) {
        // Use cookies from next/headers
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
          throw error
        }

        if (!user) {
          return null
        }

        return user.user
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
