'use client'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/AppSidebar'
import { Separator } from '@/components/ui/separator'
import { useSession } from 'next-auth/react'
import { ThemeToggle } from '@/components/ThemeToggle'
import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()

  if (session?.user?.role !== 'admin') {
    return (
      <div className="flex h-screen items-center justify-center text-center">
        <div>
          <p className="text-xl font-bold">Access Denied</p>
          <Link href={'/'} className="underline">
            Go Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <p className="select-none">Dashboard</p>
        </div>

        <ThemeToggle />
      </header>

      <main>
        <div className="p-8">{children}</div>
      </main>
    </SidebarInset>
  </SidebarProvider>
  )
}
