'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import EditProfilePictureModal from './EditProfilePictureModal'
import EditUsernameModal from './EditUsernameModal'
import { useSession } from 'next-auth/react'
import { useLocationContext } from './LocationContext'
import { useTranslation } from 'react-i18next'
import RateUsModal from './RateUsModal'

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
  const [isRateUsOpen, setIsRateUsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)

  const { data: session, update } = useSession()
  const { location } = useLocationContext()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        toggleDropdown()
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDropdownOpen, toggleDropdown])

  // Use session data as source of truth
  const profileImg = session?.user?.img ?? img
  const userName =
    session?.user?.first_name && session?.user?.last_name
      ? `${session.user.first_name} ${session.user.last_name}`.trim()
      : name

  const default_img: string[] = userName.split(' ')
  const img_initials =
    (default_img[0]?.substring(0, 1) ?? '') +
    (default_img[1]?.substring(0, 1) ?? '')

  const { t } = useTranslation()

  const updateProfileImage = async (newImgUrl: string) => {
    try {
      await update({
        user: {
          ...session?.user,
          img: newImgUrl,
        },
      })
    } catch (error) {
      console.error('Failed to update profile image:', error)
    }
  }

  const updateUsername = async (newName: string) => {
    try {
      await update({
        user: {
          ...session?.user,
          first_name: newName.split(' ')[0] ?? '',
          last_name: newName.split(' ').slice(1).join(' ') ?? '',
        },
      })
    } catch (error) {
      console.error('Failed to update username:', error)
    }
  }

  return (
    <div className="hide-on-focus relative flex cursor-pointer items-center dark:bg-[#213343]">
      <div ref={triggerRef} className="flex items-center">
        {profileImg ? (
          <img
            src={profileImg || '/placeholder.svg'}
            alt="User profile image"
            className="h-12 w-12 rounded-full border-2 border-black/10 object-cover object-top dark:border-white/50"
            onClick={toggleDropdown}
          />
        ) : (
          <div
            className="flex h-11 w-11 min-w-11 items-center justify-center rounded-full bg-[#6B9AC4]"
            onClick={toggleDropdown}
          >
            <p className="text-xl font-semibold text-white">{img_initials}</p>
          </div>
        )}
        <span
          className="hidden cursor-pointer px-2 text-[17px] sm:block"
          onClick={toggleDropdown}
        >
          {userName}
        </span>

        <img
          src="/settings.png"
          alt="Settings"
          className="ml-2 h-5 w-5 dark:invert sm:ml-0"
          onClick={toggleDropdown}
        />
      </div>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 top-full z-[999] mt-2 w-48 rounded-md border border-[rgba(0,_0,_0,_0.1)] bg-white dark:bg-[#213343]"
        >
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
            {session?.user?.role === 'admin' && (
              <>
                <li>
                  <Link
                    href="/dashboard"
                    className="block w-full px-4 py-2 text-left font-bold text-blue-600 hover:bg-gray-100 dark:hover:bg-slate-900"
                  >
                    {t('profile.adminDashboard')}
                  </Link>
                </li>

                <hr className="mx-4 my-2 border-gray-300" />
              </>
            )}

            <li>
              <button
                onClick={() => {
                  setIsProfileModalOpen(true)
                  toggleDropdown()
                }}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.editProfilePicture')}
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setIsUsernameModalOpen(true)
                  toggleDropdown()
                }}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.editUsername')}
              </button>
            </li>

            <li>
              <button
                onClick={() => {
                  setIsRateUsOpen(true)
                  toggleDropdown()
                }}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.rateUs')}
              </button>
            </li>

            {!location ? (
              <li>
                <button
                  onClick={() => {
                    window.location.href = '/map'
                  }}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-900"
                >
                  {t('profile.enableLocation')}
                </button>
              </li>
            ) : null}

            <hr className="mx-4 my-2 border-gray-300" />

            <li>
              <button
                onClick={() => signOut()}
                className="block w-full px-4 py-2 text-left font-bold text-red-600 hover:bg-gray-100 dark:hover:bg-slate-900"
              >
                {t('profile.signOut')}
              </button>
            </li>
          </ul>
        </div>
      )}

      {isProfileModalOpen && (
        <EditProfilePictureModal
          userEmail={email}
          currentImage={profileImg}
          onClose={() => setIsProfileModalOpen(false)}
          onUpdate={(newImgUrl) => {
            void updateProfileImage(newImgUrl)
          }}
        />
      )}

      {isUsernameModalOpen && (
        <EditUsernameModal
          userEmail={email}
          currentName={userName}
          onClose={() => setIsUsernameModalOpen(false)}
          onUpdate={(newName) => {
            void updateUsername(newName)
          }}
        />
      )}

      {isRateUsOpen && (
        <RateUsModal
          modalState={isRateUsOpen}
          closeModal={() => setIsRateUsOpen(false)}
        />
      )}
    </div>
  )
}

export default UserProfile
