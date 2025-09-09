'use client'

import { Home, Inbox } from 'lucide-react'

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
import { useSession } from 'next-auth/react'

export function AppSidebar() {
  const items = [
    {
      title: 'Establishments',
      url: '/dashboard',
      icon: Home,
    },
    {
      title: 'Add Establishment',
      url: '/dashboard/add',
      icon: Inbox,
    },
  ]

  const { data: session } = useSession()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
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
          <SidebarGroupLabel>Platform options</SidebarGroupLabel>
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
            name:
              `${session?.user?.first_name ?? ''} ${session?.user?.last_name ?? ''}`.trim() ||
              'Unknown User',
            email: session?.user?.email ?? 'No email',
            avatar: session?.user?.img ?? 'https://github.com/shadcn.png',
          }}
        />
      </SidebarFooter>
    </Sidebar>
  )
}
