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
import { Languages } from '@/components/LanguageOptions'
import { useTranslation } from 'react-i18next'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()

  const { t } = useTranslation()

  if (session?.user?.role !== 'admin') {
    return (
      <div className="flex h-screen items-center justify-center text-center">
        <div>
          <p className="text-xl font-bold">{t('access_denied')}</p>
          <Link href={'/'} className="underline">
            {t('go_back_home')}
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
          <p className="select-none">{t('dashboard')}</p>
        </div>

        <div className="flex items-center z-[50] gap-0">
          <ThemeToggle />
          <Languages />
        </div>
      </header>

      <main>
        <div className="p-8">{children}</div>
      </main>
    </SidebarInset>
  </SidebarProvider>
  )
}
