'use client'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from '@/context/theme-context'
import { LanguageProvider } from '@/context/LanguageContext' 


const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </ThemeProvider>
    </SessionProvider>
  )
}

export default Providers
