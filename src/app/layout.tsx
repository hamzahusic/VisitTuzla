import '@/styles/globals.css'

import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'debacode Website Template',
  description: 'A template for debacode websites',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
