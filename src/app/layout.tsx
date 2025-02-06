import Providers from '@/components/Providers'
import '@/styles/globals.css'
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Visit Tuzla',
  description: 'Best place to find about Tuzla!',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
