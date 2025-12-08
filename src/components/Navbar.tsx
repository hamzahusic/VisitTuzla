'use client'

import Image from 'next/image'
import logo from '../assets/icons/logo.png'
import search from '../assets/icons/search.png'

import { signOut, useSession } from 'next-auth/react'
import UserProfile from './UserProfile'
import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import LoginAndRegisterLinks from './LoginRegisterLinks'
import { ThemeToggle } from './ThemeToggle'
import Link from 'next/link'
import { useEstablishmentContext } from './EstablishmentsContext'
import { type Establishment } from '@/types/types'
import { Languages } from './LanguageOptions'
import { useTranslation } from 'react-i18next'

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const { data: session } = useSession()
  const { filteredEstablishments, setEstablishmentsOverview } =
    useEstablishmentContext()

  const { t } = useTranslation()

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  // Function to get translated type
  const getTranslatedType = useCallback(
    (type: string) => {
      const typeKey = type.toLowerCase()

      // Map establishment types to translation keys
      const typeTranslationMap: Record<string, string> = {
        caffe: 'cafe',
        cafe: 'cafe',
        bakery: 'bakery',
        restaurant: 'restaurant',
        souvenirs: 'souvenirs',
        hotel: 'hotel',
        mall: 'mall',
        hospital: 'hospital',
        airport: 'airport.airport',
      }

      const translationKey = typeTranslationMap[typeKey]
      return translationKey ? t(translationKey) : type
    },
    [t]
  )

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Memoize search results to avoid unnecessary filtering
  const searchResults = useMemo(() => {
    if (!searchQuery) return []

    const query = searchQuery.toLowerCase()
    return filteredEstablishments.filter((establishment) => {
      const translatedType = getTranslatedType(establishment.type).toLowerCase()

      return (
        establishment.name.toLowerCase().includes(query) ||
        establishment.type.toLowerCase().includes(query) ||
        translatedType.includes(query)
      )
    })
  }, [searchQuery, filteredEstablishments, t])

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    setIsSearchOpen(value !== '')
  }, [])

  const handleSelectEstablishment = useCallback(
    (establishment: Establishment) => {
      setEstablishmentsOverview(establishment)
      setSearchQuery('')
      setIsSearchOpen(false)
      inputRef.current?.blur()
    },
    [setEstablishmentsOverview]
  )

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false)
        inputRef.current?.blur()
      }
    },
    []
  )

  return (
    <nav className="navbar-container z-[300] mx-auto flex max-w-[1440px] items-center gap-[5px] px-2 pb-[18px] pt-[13px] lg:gap-[19px] lg:px-5 lg:pb-[25px] lg:pt-[15px]">
      <div className="flex flex-auto items-center gap-2 sm:flex-1">
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            width={40}
            height={41}
            alt="Visit Tuzla logo"
            className="cursor-pointer"
          />
        </Link>
        <div className="relative flex-1" ref={searchRef}>
          <div className="z-[10] flex items-center gap-2 rounded-[20px] border border-black/20 bg-black/5 px-3 py-2 dark:border-white/30 dark:bg-white/10 md:px-4 md:py-[10px]">
            <Image
              src={search}
              width={22}
              height={22}
              alt="Search icon"
              className="block min-w-[22px] dark:invert"
            />
            <input
              ref={inputRef}
              type="search"
              name="search-bar"
              id="searchBarInput"
              placeholder={t('searchPlaceholder')}
              className="w-full bg-transparent text-lg placeholder-black/50 outline-none dark:placeholder-white/50 md:flex-1"
              value={searchQuery}
              onChange={handleSearch}
              onFocus={() => searchQuery && setIsSearchOpen(true)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
          </div>

          {/* Search Results Dropdown */}
          {isSearchOpen && searchResults.length > 0 && (
            <div className="hide-no-focus absolute left-0 right-0 top-full z-[55] mt-2 max-h-[400px] overflow-y-auto rounded-[16px] border border-black/20 bg-white shadow-lg dark:border-white/30 dark:bg-[#1e293b]">
              {searchResults.map((establishment) => (
                <button
                  key={establishment.id}
                  className="flex w-full items-start gap-3 border-b border-black/10 px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5"
                  type="button"
                  onMouseDown={(e) => {
                    // Prevent input blur before click is processed
                    e.preventDefault()
                    handleSelectEstablishment(establishment)
                  }}
                >
                  {establishment?.images[0] && (
                    <img
                      src={establishment.images[0]}
                      alt={establishment.name}
                      width={60}
                      height={60}
                      className="h-[60px] w-[60px] rounded-lg object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-black dark:text-white">
                      {establishment.name}
                    </h3>
                    <p className="text-sm text-black/60 dark:text-white/60">
                      {getTranslatedType(establishment.type)}
                    </p>
                    <p className="truncate text-xs text-black/50 dark:text-white/50">
                      {establishment.address}
                    </p>
                  </div>
                  {establishment.rating && (
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-yellow-500">★</span>
                      <span className="text-black dark:text-white">
                        {establishment.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* No Results Message */}
          {isSearchOpen && searchQuery && searchResults.length === 0 && (
            <div className="hide-no-focus absolute left-0 right-0 top-full z-[55] mt-2 rounded-[16px] border border-black/20 bg-white px-4 py-6 text-center shadow-lg dark:border-white/30 dark:bg-[#1e293b]">
              <p className="text-black/60 dark:text-white/60">
                {t('noResults', { query: searchQuery })}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="z-[50] flex items-center gap-0">
        <ThemeToggle />
        <Languages />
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
      <Link href="/get-around" className="hide-on-focus px-3">
        <button className="hidden w-full rounded-[20px] border border-black bg-black p-4 py-[14px] text-[16px] text-white dark:border-white/50 dark:bg-white/20 md:block">
          {t('getAround')}
        </button>
      </Link>
    </nav>
  )
}

export default Navbar
