'use client'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from '@/context/theme-context'

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </SessionProvider>
  )
}

export default Providers
