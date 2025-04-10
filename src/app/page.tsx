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

const Welcome = () => {
  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-between">
      {/* Pozadinska slika */}
      {
        <Image
          src={WelcomeImage}
          alt="Welcome background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute bottom-0 left-0 right-0 top-0 z-0 brightness-50"
        />
      }

      <div>
        <RoundedLogoBox />
        <LanguageSelector />
      </div>

      <BigText />
      <div className="z-10 flex flex-col items-center">
        <div className="flex flex-col gap-[20px] sm:flex-row">
          <Register />
          <Login />
        </div>
        <Map />
      </div>
      <Footer />
    </div>
  )
}

export default Welcome
