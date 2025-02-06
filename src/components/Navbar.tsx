'use client'

import Image from 'next/image'
import logo from '../assets/icons/logo.png'
import search from '../assets/icons/search.png'
import light from '../assets/icons/light.png'
import LogoutIcon from '../assets/icons/logout.png'
import Link from 'next/link'

import { signOut, useSession } from 'next-auth/react'

const Navbar = () => {
  const { data: session } = useSession()

  console.log(session)

  return (
    <nav className="mx-auto flex max-w-[1440px] items-center gap-[10px] px-2 pb-[18px] pt-[13px] lg:gap-[19px] lg:px-5 lg:pb-[25px] lg:pt-[15px]">
      <div className="flex flex-1 items-center gap-2">
        <Image src={logo} width={40} height={41} alt="Visit Tuzla logo" />
        <div className="flex flex-1 items-center gap-2 rounded-[20px] border border-black/20 bg-black/5 px-3 py-2 md:px-4 md:py-[10px]">
          <Image src={search} width={22} height={22} alt="Search icon" />
          <input
            type="search"
            name="search-bar"
            placeholder="Search best coffee..."
            className="w-full bg-transparent text-lg placeholder-black/50 outline-none md:flex-1"
          />
        </div>
      </div>
      <button className="hidden rounded-full border border-black/20 bg-black/5 p-[10px] sm:block">
        <Image src={light} width={25} height={25} alt="Light mode icon" />
      </button>
      {!session?.user ? (
        <div className="flex items-center gap-[10px] text-[17px] lg:gap-4">
          <Link href={'/login'}>Login</Link>
          <Link
            href={'/register'}
            className="rounded-[20px] bg-black px-[11px] py-[10px] text-white md:px-[23px] md:py-[13px]"
          >
            Register
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-[10px] text-[17px] lg:gap-4">
          <div className="flex items-center gap-2">
            <img
              src={session.user.img}
              alt="User image"
              className="h-12 w-12 rounded-full border-2 border-black/50 object-cover"
            />
            <p className="text-[17px]">
              {session.user.first_name} {session.user.last_name}
            </p>
          </div>
          <button
            onClick={() => signOut()}
            className="rounded-full bg-red-600 pb-3 pl-4 pr-3 pt-3"
          >
            <Image src={LogoutIcon} alt="logout icon" width={22} />
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
