import React from 'react'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import UserProfile from './UserProfile'
import LoginAndRegisterLinks from './LoginRegisterLinks'

interface HeaderProps {
  toggleDropdown: () => void
  isDropdownOpen: boolean
}

const Header: React.FC<HeaderProps> = ({ toggleDropdown, isDropdownOpen }) => {
  const { data: session } = useSession()

  return (
    <header className="relative flex items-center justify-between bg-white p-4 dark:bg-white/0">
      {/* Logo Section */}
      <div className="flex items-center">
        <img src="/goaTZ.png" alt="App Logo" className="mr-2 h-8 w-8" />
      </div>

      {/* Centered Title */}
      <h1 className="absolute inset-x-0 hidden text-center text-2xl font-bold lg:block">
        Visit Tuzla
      </h1>

      {/* Navigation Section */}
      <nav className="relative flex items-center space-x-4">
        <Link
          href="/map"
          className="text-black-500 cursor-text font-semibold hover:underline"
        >
          Map
        </Link>

        {/* Profile Section */}
        {session ? (
          <UserProfile
            toggleDropdown={toggleDropdown}
            isDropdownOpen={isDropdownOpen}
            img={session?.user.img}
            name={session?.user.first_name + ' ' + session?.user.last_name}
            email={session?.user.email ?? ''}
            signOut={signOut}
          />
        ) : (
          <LoginAndRegisterLinks />
        )}
      </nav>
    </header>
  )
}

export default Header
