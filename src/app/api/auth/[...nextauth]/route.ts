import { authOptions } from '@/utils/authOptions'
import NextAuth from 'next-auth'

const handler = NextAuth(authOptions) as (request: Request) => void

export { handler as GET, handler as POST }
