'use client'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from '@/context/theme-context'
import { LocationProvider } from './LocationContext'

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LocationProvider>{children}</LocationProvider>
      </ThemeProvider>
    </SessionProvider>
  )
}

export default Providers
