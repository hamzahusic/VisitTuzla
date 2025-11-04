import React from 'react'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import UserProfile from './UserProfile'
import LoginAndRegisterLinks from './LoginRegisterLinks'
import { ThemeToggle } from './ThemeToggle'
import { Languages } from './LanguageOptions'
import { useTranslation } from 'react-i18next'


interface HeaderProps {
  toggleDropdown: () => void
  isDropdownOpen: boolean
}

const Header: React.FC<HeaderProps> = ({ toggleDropdown, isDropdownOpen }) => {
  const { data: session } = useSession()

  const { t } = useTranslation()


  return (
    <header className="relative flex items-center justify-between bg-white p-4 dark:bg-white/0">
      {/* Logo Section */}
      <div className="flex cursor-pointer items-center">
        <Link href="/">
          <img
            src="/goaTZ.png"
            alt="App Logo"
            className="mr-2 h-8 w-8 cursor-pointer"
          />
        </Link>
      </div>

      {/* Centered Title */}
      <Link href="/" className="absolute inset-x-0 hidden lg:block">
        <h1 className="cursor-pointer text-center text-2xl font-bold">
          Visit Tuzla
        </h1>
      </Link>

      {/* Navigation Section */}
      <nav className="relative flex items-center space-x-4">
        <div className="flex items-center z-[50] gap-0">
          <ThemeToggle />
          <Languages />
        </div>
        <Link
          href="/map"
          className="text-black-500 cursor-pointer font-semibold hover:underline"
        >
          {t('navigation.map')}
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
