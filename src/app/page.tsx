'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'

import WelcomeImage from '@/assets/welcome_image.jpg'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

const Welcome = () => {
  const { language, setLanguage } = useLanguage()
  const languages = [
    { name: 'english', label: 'English', icon: '/uk_flag_icon.png' },
    { name: 'german', label: 'German', icon: '/german_flag_icon.png' },
    { name: "bosnian", label: "Bosnian", icon: "/bh_flag_icon.png" },

  ]


  const [menuOpen, setMenuOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [coords, setCoords] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (menuOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setCoords({ top: rect.bottom + window.scrollY + 4, left: rect.left })
    }
  }, [menuOpen])

  const selectedLang = languages.find((l) => l.name === language)

  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={WelcomeImage}
          alt="Beautiful view of Tuzla city"
          fill
          className="object-cover"
          quality={100}
          priority
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex w-full items-center justify-between p-4 sm:p-6 lg:px-12">
          {/* Logo with Visit Tuzla Text */}
          <div className="flex items-center">
            <div className="flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 backdrop-blur-sm sm:gap-4 sm:px-6 sm:py-3">
              <Image
                src="/goaTZ.png"
                alt="Visit Tuzla"
                width={400}
                height={80}
                className="h-9 w-auto sm:h-8"
              />
              <div className="hidden flex-col sm:flex">
                <span className="text-sm font-bold text-white sm:text-lg lg:text-xl">
                  Visit Tuzla
                </span>
                <span className="hidden text-xs text-white/80 sm:block lg:text-sm">
                  {t('toursimGuide')}
                </span>
              </div>
            </div>
          </div>

          {/* Language Selector and Get Around Button */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-4 backdrop-blur-sm sm:gap-3 sm:px-4">
              <button
                ref={buttonRef}
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 text-white"
              >
                {selectedLang && (
                  <>
                    <img
                      src={selectedLang.icon}
                      alt={selectedLang.label}
                      className="w-5 h-5 object-contain"
                    />
                    <span>{selectedLang.label}</span>
                  </>
                )}
              </button>

              {menuOpen &&
                createPortal(
                  <div
                    style={{ top: coords.top, left: coords.left }}
                    className="fixed z-[3000] w-36 rounded-md border border-[rgba(0,0,0,0.1)] bg-white shadow-lg dark:bg-[#213343] "
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.name}
                        onClick={() => {
                          setLanguage(lang.name as 'english' | 'german')
                          setMenuOpen(false)
                        }}
                        className="flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        <img
                          src={lang.icon}
                          alt={lang.label}
                          className="w-5 h-5"
                        />
                        <span>{lang.label}</span>
                      </button>
                    ))}
                  </div>,
                  document.body
                )}
            </div>

            <Link
              href={'/get-around'}
              className="rounded-full bg-white px-3 py-[15px] text-sm text-black hover:bg-white/90 sm:px-4 sm:py-[13px] sm:text-base"
            >
                {t("getAround")}
            </Link>
          </div>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:py-12">
          <div className="mx-auto max-w-4xl px-2 text-center">
            <h1 className="mb-8 text-balance text-5xl font-extrabold leading-tight text-white sm:mb-6 md:text-5xl lg:text-7xl">
              {t("headline")} {' '}
            </h1>

            <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
              {t("description")}
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-6 px-4 sm:mt-12">
            {/* Primary Actions */}
            <div className="flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:gap-4">
              <Link href="/register" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full rounded-full bg-white px-6 py-3 text-base font-semibold text-black hover:bg-white/90 sm:px-8 sm:text-lg"
                >
                  {t("getStarted")}
                </Button>
              </Link>

              <Link href="/login" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full rounded-full border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 sm:px-8 sm:text-lg"
                >
                  {t("signIn")}
                </Button>
              </Link>
            </div>

            {/* Secondary Action */}
            <Link href="/map">
              <Button
                variant="ghost"
                className="group flex items-center gap-2 py-3 text-white/80"
              >
                <MapPin className="h-4 w-4 transition-transform" />
                <span className="text-sm sm:text-base">
                  {t("exploreMap")}
                </span>
              </Button>
            </Link>
          </div>
        </main>

        <footer className="flex w-full justify-center p-6">
          <p className="text-center text-sm text-white/60">
            © 2025 Visit Tuzla. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  )
}

export default Welcome
