'use client'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from '@/context/theme-context'
import { LanguageProvider } from '@/context/LanguageContext' 
import { LocationProvider } from './LocationContext'

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LocationProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </LocationProvider>
      </ThemeProvider>
    </SessionProvider>
  )
}

export default Providers
