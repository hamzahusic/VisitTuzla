'use client'

import Link from 'next/link'

interface UserData {
  toggleDropdown: () => void
  isDropdownOpen: boolean
  img?: string
  name: string
  signOut: () => void
}

const UserProfile = ({
  toggleDropdown,
  isDropdownOpen,
  img,
  name,
  signOut,
}: UserData) => {
  const default_name: string[] = name.split(' ')
  const name_initials =
    (default_name[0]?.substring(0, 1).toUpperCase() ?? '') +
    (default_name[1]?.substring(0, 1).toUpperCase() ?? '')

  return (
    <div className="relative flex cursor-pointer items-center space-x-2">
      {img ? (
        <img
          src={img}
          alt="User profile image"
          className="h-12 w-12 rounded-full border-2 border-black/50 object-cover object-top"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6B9AC4]">
          <p className="text-xl font-semibold text-white">{name_initials}</p>
        </div>
      )}
      <span className="hidden text-[17px] sm:block">{name ? name : ''}</span>
      <img
        src="/settings.png"
        alt="Settings"
        className="h-5 w-5 dark:invert"
        onClick={toggleDropdown}
      />

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-md border border-[rgba(0,_0,_0,_0.1)] bg-white dark:bg-slate-800 dark:text-white/70">
          <div className="flex items-center space-x-2 px-4 py-2 font-bold text-gray-800 dark:text-white/70">
            {img ? (
              <img
                src={img}
                alt="User profile image"
                className="h-8 w-8 rounded-full border-2 border-black/50 object-cover object-top"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6B9AC4]">
                <p className="text-base font-semibold text-white">
                  {name_initials}
                </p>
              </div>
            )}
            <span>{name ? name : ''}</span>
          </div>
          <hr className="mx-4 mb-2 border-gray-300" />
          <ul className="space-y-1">
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Edit profile picture
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Edit username
              </Link>
            </li>
            <hr className="mx-4 my-2 border-gray-300" />
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Change account
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                BIH/EN
              </Link>
            </li>
            <hr className="mx-4 my-2 border-gray-300" />
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Dark mode
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Enable location
              </Link>
            </li>
            <hr className="mx-4 my-2 border-gray-300" />
            <li>
              <Link
                href="#"
                className="text-black-600 block cursor-pointer px-4 py-2 font-bold hover:bg-gray-100 dark:hover:bg-slate-900"
                onClick={() => signOut()}
              >
                Sign out
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 font-bold text-red-600 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Delete account
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default UserProfile
