'use client'

import Link from 'next/link'
import { useState } from 'react'
import EditProfilePictureModal from './EditProfilePictureModal'
import EditUsernameModal from './EditUsernameModal'
import { useTranslation } from 'react-i18next'

interface UserData {
  toggleDropdown: () => void
  isDropdownOpen: boolean
  img?: string
  name: string
  email: string
  signOut: () => void
}

const UserProfile = ({
  toggleDropdown,
  isDropdownOpen,
  img,
  name,
  email,
  signOut,
}: UserData) => {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [isUsernameModalOpen, setIsUsernameModalOpen] = useState(false)
  const [profileImg, setProfileImg] = useState(img)
  const [userName, setUserName] = useState(name)

  const default_img: string[] = userName.split(' ')
  const img_initials =
    (default_img[0]?.substring(0, 1) ?? '') +
    (default_img[1]?.substring(0, 1) ?? '')


  const { t } = useTranslation()
  
  return (
    <div className="hide-on-focus relative flex cursor-pointer items-center space-x-2 dark:bg-[#213343]">
      {profileImg ? (
        <img
          src={profileImg || '/placeholder.svg'}
          alt="User profile image"
          className="h-12 w-12 rounded-full border-2 border-black/10 object-cover object-top dark:border-white/50"
          onClick={toggleDropdown}
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6B9AC4]">
          <p className="text-xl font-semibold text-white">{img_initials}</p>
        </div>
      )}
      <span
        className="hidden cursor-pointer text-[17px] sm:block px-2"
        onClick={toggleDropdown}
      >
        {userName}
      </span>

      <img
        src="/settings.png"
        alt="Settings"
        className="h-5 w-5 dark:invert"
        onClick={toggleDropdown}
      />

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full z-[999] mt-2 w-48 rounded-md border border-[rgba(0,_0,_0,_0.1)] bg-white dark:bg-[#213343]">
          <div className="flex items-center space-x-2 px-4 py-2 font-bold text-gray-800 dark:text-white">
            {profileImg ? (
              <img
                src={profileImg || '/placeholder.svg'}
                alt="User profile image"
                className="h-8 w-8 rounded-full border-2 border-black/50 object-cover object-top"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6B9AC4]">
                <p className="text-base font-semibold text-white">
                  {img_initials}
                </p>
              </div>
            )}
            <span>{userName}</span>
          </div>
          <hr className="mx-4 mb-2 border-gray-300" />
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.editProfilePicture')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setIsUsernameModalOpen(true)}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.editUsername')}
              </button>
            </li>
            {/* <hr className="mx-4 my-2 border-gray-300" />
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                Change account
              </Link>
            </li> */}
            {/* 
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
            */}
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                 {t('profile.enableLocation')}
              </Link>
            </li>
            <hr className="mx-4 my-2 border-gray-300" />
            <li>
              <button
                onClick={() => signOut()}
                className="block w-full px-4 py-2 text-left font-bold hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.signOut')}
              </button>
            </li>
            <li>
              <Link
                href="#"
                className="block cursor-pointer px-4 py-2 font-bold text-red-600 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.deleteAccount')}
              </Link>
            </li>
          </ul>
        </div>
      )}

      {isProfileModalOpen && (
        <EditProfilePictureModal
          userEmail={email}
          onClose={() => setIsProfileModalOpen(false)}
          onUpdate={(newImgUrl) => setProfileImg(newImgUrl)}
        />
      )}

      {isUsernameModalOpen && (
        <EditUsernameModal
          userEmail={email}
          currentName={userName}
          onClose={() => setIsUsernameModalOpen(false)}
          onUpdate={(newName) => setUserName(newName)}
        />
      )}
    </div>
  )
}

export default UserProfile
