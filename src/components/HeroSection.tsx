'use client'

import React from 'react'
import { useTranslation } from 'react-i18next'

const HeroSection = () => {

  const { t } = useTranslation()

  return (
    <section
      className="relative rounded-b-3xl rounded-t-3xl bg-cover bg-[center_top_44%] py-20 text-center text-white md:py-28 lg:py-32"
      style={{
        backgroundImage: "url('GA_mesa.png')",
        backgroundColor: '#1a4d6d', // Fallback color if image doesn't load
      }}
    >
      {/* Mobile/Tablet Hero Text */}
      <h2 className="px-4 text-3xl font-extrabold sm:text-4xl md:text-5xl lg:hidden">
        {t('hero.title')}
      </h2>
      <p className="mt-4 px-4 text-base sm:text-lg md:text-xl lg:hidden">
         {t('hero.subtitle')}
      </p>

      {/* Desktop Hero Text */}
      <h2 className="hidden text-6xl font-extrabold lg:block">
         {t('hero.title')}
      </h2>
      <p className="mt-6 hidden text-2xl lg:block">
        {t('hero.subtitle')}      
      </p>
    </section>
  )
}

export default HeroSection
