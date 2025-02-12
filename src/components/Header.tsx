import React from 'react'
import Link from 'next/link'

interface HeaderProps {
  toggleDropdown: () => void
  isDropdownOpen: boolean
}

const Header: React.FC<HeaderProps> = ({ toggleDropdown, isDropdownOpen }) => {
  return (
    <header className="relative flex items-center justify-between bg-white p-4">
      {/* Logo Section */}
      <div className="flex items-center">
        <img src="/goaTZ.png" alt="App Logo" className="mr-2 h-8 w-8" />
      </div>

      {/* Centered Title */}
      <h1 className="absolute inset-x-0 text-center text-2xl font-bold">
        Visit Tuzla
      </h1>

      {/* Navigation Section */}
      <nav className="relative flex items-center space-x-4">
        <Link
          href="#"
          className="text-black-500 cursor-text font-semibold hover:underline"
        >
          Map
        </Link>

        {/* Profile Section */}
        <div className="relative flex cursor-pointer items-center space-x-2">
          <img
            src="/JD_pfp.png"
            alt="John Doe"
            className="h-8 w-8 rounded-full"
          />
          <span className="text-lg">John Doe</span>
          <img
            src="/settings.png"
            alt="Settings"
            className="h-5 w-5"
            onClick={toggleDropdown}
          />

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-md bg-white shadow-2xl">
              <div className="flex items-center space-x-2 px-4 py-2 font-bold text-gray-800">
                <img
                  src="/JD_pfp.png"
                  alt="John Doe"
                  className="h-6 w-6 rounded-full"
                />
                <span>John Doe</span>
              </div>
              <hr className="mx-4 my-2 border-gray-300" />
              <ul className="space-y-1">
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    Edit profile picture
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    Edit username
                  </Link>
                </li>
                <hr className="mx-4 my-2 border-gray-300" />
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    Change account
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    BIH/EN
                  </Link>
                </li>
                <hr className="mx-4 my-2 border-gray-300" />
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    Dark mode
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    Enable location
                  </Link>
                </li>
                <hr className="mx-4 my-2 border-gray-300" />
                <li>
                  <Link
                    href="#"
                    className="text-black-600 block cursor-pointer px-4 py-2 font-bold hover:bg-gray-100"
                  >
                    Sign out
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block cursor-pointer px-4 py-2 font-bold text-red-600 hover:bg-gray-100"
                  >
                    Delete account
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header
