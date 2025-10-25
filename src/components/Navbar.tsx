'use client'

import Image from 'next/image'
import logo from '../assets/icons/logo.png'
import search from '../assets/icons/search.png'

import { signOut, useSession } from 'next-auth/react'
import UserProfile from './UserProfile'
import { useState } from 'react'
import LoginAndRegisterLinks from './LoginRegisterLinks'
import { ThemeToggle } from './ThemeToggle'
import Link from 'next/link'

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { data: session } = useSession()

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  console.log(session)

  return (
    <nav className="z-[300] mx-auto flex max-w-[1440px] items-center gap-[10px] px-2 pb-[18px] pt-[13px] lg:gap-[19px] lg:px-5 lg:pb-[25px] lg:pt-[15px]">
      <div className="flex flex-1 items-center gap-2">
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            width={40}
            height={41}
            alt="Visit Tuzla logo"
            className="cursor-pointer"
          />
        </Link>
        <div className="z-[10] flex flex-1 items-center gap-2 rounded-[20px] border border-black/20 bg-black/5 px-3 py-2 dark:border-white/30 dark:bg-white/10 md:px-4 md:py-[10px]">
          <Image
            src={search}
            width={22}
            height={22}
            alt="Search icon"
            className="block dark:invert"
          />
          <input
            type="search"
            name="search-bar"
            placeholder="Search best coffee..."
            className="w-full bg-transparent text-lg placeholder-black/50 outline-none dark:placeholder-white/50 md:flex-1"
          />
        </div>
      </div>
      <div className="z-[50]">
        <ThemeToggle />
      </div>
      {!session?.user ? (
        <LoginAndRegisterLinks />
      ) : (
        <UserProfile
          toggleDropdown={toggleDropdown}
          isDropdownOpen={isDropdownOpen}
          img={session?.user.img}
          name={
            session?.user.first_name + ' ' + (session?.user.last_name ?? ' ')
          }
          email={session?.user.email ?? ''}
          signOut={signOut}
        />
      )}
      <Link href="/get-around">
        <button className="dark:border-[hsla(0, 0%, 100%, .3)] hidden w-full rounded-[20px] bg-black p-4 py-[14px] text-[16px] text-white dark:border dark:bg-white/20 md:block">
          Get around
        </button>
      </Link>
    </nav>
  )
}

export default Navbar
