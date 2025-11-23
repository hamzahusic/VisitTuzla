'use client'

import { Home, Inbox, Star, User } from 'lucide-react'
import { useSession } from 'next-auth/react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { NavUser } from './NavUser'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
//import { title } from 'process'

export function AppSidebar() {
  const { t } = useTranslation()
  const { data: session } = useSession()

  if (!session?.user) return null

  const items = [
    {
      title: t('establishments'),
      url: '/dashboard',
      icon: Home,
    },
    {
      title: t('add_establishment'),
      url: '/dashboard/add',
      icon: Inbox,
    },
    {
      title: t('users'),
      url: '/dashboard/users',
      icon: User,
    },
    {
      title: t('Review'),
      url: '/dashboard/rating',
      icon: Star,
    },
  ]

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/map">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-sidebar-primary-foreground">
                  <Image
                    src="/goaTZ.png"
                    alt="Visit Tuzla logo"
                    width={50}
                    height={50}
                  />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Visit Tuzla</span>
                  <span className="truncate text-xs">Platform</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('platform_options')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: `${session.user.first_name ?? ''} ${session.user.last_name ?? ''}`,
            email: session.user.email ?? '',
            avatar: session.user.img ?? '/placeholder-avatar.png',
          }}
        />
      </SidebarFooter>
    </Sidebar>
  )
}
