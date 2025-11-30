'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { createPortal } from 'react-dom'

interface LanguageOption {
  name: 'english' | 'german' | 'bosnian'
  label: string
  icon: string
}

export function Languages() {
  const { language, setLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [coords, setCoords] = useState({ top: 0, left: 0 })

  const languages: LanguageOption[] = [
    { name: 'english', label: 'English', icon: '/uk_flag_icon.png' },
    { name: 'german', label: 'German', icon: '/german_flag_icon.png' },
    { name: 'bosnian', label: 'Bosnian', icon: '/bh_flag_icon.png' },
  ]
  const selectedLang = languages.find((l) => l.name === language)

  useEffect(() => {
    if (menuOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setCoords({ top: rect.bottom + window.scrollY, left: rect.right - 144 }) // 144px = width dropdown
    }
  }, [menuOpen])

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center rounded-full p-2 hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <img
          src={selectedLang?.icon}
          alt={selectedLang?.label}
          className="h-6 w-6 min-w-7 object-contain"
        />
      </button>

      {menuOpen &&
        createPortal(
          <div
            style={{ top: coords.top, left: coords.left }}
            className="fixed z-[3000] mt-4 w-36 rounded-md bg-white shadow-lg dark:bg-[#213343]"
          >
            {languages.map((lang) => (
              <button
                key={lang.name}
                onClick={() => {
                  setLanguage(lang.name)
                  setMenuOpen(false)
                }}
                className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
              >
                <img src={lang.icon} alt={lang.label} className="h-5 w-5" />
                <span>{lang.label}</span>
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
