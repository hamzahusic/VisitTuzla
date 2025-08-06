'use client'

import '@/styles/globals.css'
import Image from 'next/image'
import WelcomeImage from '@/assets/welcome_image.jpg'
import RoundedLogoBox from '@/components/welcomeLogo'
import LanguageSelector from '@/components/welcomeLanguage'
import BigText from '@/components/welcomeText'
import Register from '@/components/welcomeRegister'
import Login from '@/components/welcomeLogin'
import Map from '@/components/welcomeGoToMap'
import Footer from '@/components/welcomeFooter'
import { useState } from 'react'

const Welcome = () => {
  return (
    <div className="relative flex h-screen w-screen flex-col justify-between">
      {/* Pozadinska slika */}
      <Image
        src={WelcomeImage}
        alt="Welcome background"
        layout="fill"
        objectFit="cover"
        quality={100}
        className="z-0"
      />
      <div className="z-5 absolute inset-0 bg-gray-800 bg-opacity-50"></div>

      <div className="relative z-50">
        <RoundedLogoBox />
        <LanguageSelector />
      </div>
      <div className="absolute z-10 flex space-x-4">
        <BigText />

        <div className="absolute left-1/2 top-[30%] flex hidden -translate-x-1/2 transform space-x-4 md:block">
          <Register />
          <Login />
        </div>
        <div className="absolute left-1/2 top-[20%] flex -translate-x-1/2 transform flex-col items-center space-y-4 md:hidden">
          <Register />
          <Login />
        </div>
        <div className="bottom-50 absolute left-1/2 top-[75%] flex hidden -translate-x-1/2 transform space-y-0 md:block">
          <Map />
        </div>
        <div className="bottom-50 absolute left-1/2 top-[73%] flex -translate-x-1/2 transform space-y-0 py-10 md:hidden">
          <Map />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 transform">
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default Welcome
