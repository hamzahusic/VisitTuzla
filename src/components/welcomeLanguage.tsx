'use client'
import Image from 'next/image'
import WelcomeLogo from '@/assets/icons/World.png'
import { useState } from 'react'

const LanguageSelector = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const languages = ['English', 'French', 'Bosnian', 'German']

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLanguage(e.target.value)
  }

  const navigateToGetAround = () => {
    window.location.href = '/get-around' // Redirect to the Get Around page
  }

  return (
    <div className="space-7 absolute right-0 top-2 flex scale-75 transform items-center justify-between rounded-full bg-white bg-opacity-30 p-3 px-4 py-4 shadow-lg md:space-x-7 md:px-10 md:py-8">
      <div className="flex items-center">
        <Image
          src={WelcomeLogo}
          alt="welcome logo"
          width={30}
          height={30}
          className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" // Responsive logo size
        />
        <select
          value={selectedLanguage}
          onChange={handleLanguageChange}
          className="z-50 border-none bg-transparent text-white outline-none md:text-xl"
        >
          {languages.map((lang) => (
            <option
              key={lang}
              value={lang}
              className="z-50 bg-gray-500 bg-opacity-30 text-white"
            >
              {lang}
            </option>
          ))}
        </select>

        {/* "Get Around" Button */}
        <button
          className="md: ml-5 rounded-full bg-white px-2 py-2 text-xs font-bold text-black hover:bg-gray-800 sm:px-1 sm:py-1 md:px-4 md:py-2 md:text-xl"
          onClick={navigateToGetAround} // Redirect on click
        >
          Get Around
        </button>
      </div>
    </div>
  )
}

export default LanguageSelector
