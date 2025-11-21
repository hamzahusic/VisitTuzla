'use client'

import React, { useState } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import RateUsButton from './RateUsButton'


const MapFilterMobile = () => {
  const {
    selectedType,
    setSelectedType,
    averagePrice,
    setAveragePrice,
    maxDistance,
    setMaxDistance,
  } = useEstablishmentContext()
  const [isModalOpen, setIsModalOpen] = useState(false)


  const handleTypeSelect = (type: string) => {
    if (selectedType === type.toLowerCase()) {
      setSelectedType(null)
    } else {
      setSelectedType(type.toLowerCase())
    }
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAveragePrice(e.target.value)
  }

  const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxDistance(e.target.value)
  }

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const clearFilters = () => {
    setSelectedType(null)
    setAveragePrice('')
    setMaxDistance('')
    toggleModal()
  }

  const { t } = useTranslation()


  return (
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-[10px] md:hidden">
      <div className="scrollbar-hide z-50 flex items-center gap-2 overflow-y-scroll pb-2">
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'bakery' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('bakery')}
        >
          {t('bakery')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'caffe' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('caffe')}
        >
          {t('cafe')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'restaurant' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('restaurant')}
        >
          {t('restaurant')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'souvenirs' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('souvenirs')}
        >
          {t('souvenirs')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hotel' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('hotel')}
        >
          {t('hotel')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'airport' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          {t('airport.airport')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'mall' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('mall')}
        >
          {t('mall')}
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hospital' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          {t('hospital')}
        </button>
      </div>
      <button
        className="relative bottom-1 z-50 self-start text-3xl font-bold"
        onClick={toggleModal}
      >
        ...
      </button>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50"
          onClick={toggleModal}
        >
          <div
            className="relative w-full max-w-sm rounded-lg bg-white p-6 dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute right-4 top-4 hover:opacity-80"
              onClick={toggleModal}
              aria-label={t('close')}
            >
              <Image
                src="/Close.svg"
                alt={t('close') ?? 'Close'}
                width={20}
                height={20}
                className="dark:invert"
              />
            </button>

            <div className="mt-8 flex items-center gap-2">
              <p className="s text-lg font-bold">{t('exploreTuzla')}</p>

              <Link href="/get-around">
                <button className="rounded-[15px] bg-black px-[20px] py-[8px] text-[15px] text-white dark:bg-white/20">
                 {t('getAround')}
                </button>
              </Link>
          
            </div>

            <div className="mb-4 mt-2 border-t border-gray-500 dark:border-white/30 md:mt-6" />

            <h2 className="mb-4 text-lg font-bold">{t('filters')}</h2>

            <div className="mb-4">
              <label className="mb-2 block" htmlFor="price">
                 {t('averagePrice')}  (BAM)
              </label>
              <input
                type="number"
                id="price"
                value={averagePrice}
                onChange={handlePriceChange}
                className="w-full rounded-[10px] border border-gray-300 p-2 dark:bg-[#1f2937]"
                placeholder={t('enterPrice') ?? 'Enter price'}
              />
            </div>

            <div className="mb-4">
              <label className="mb-2 block" htmlFor="distance">
                  {t('maxDistance')} (km)
              </label>
              <input
                type="range"
                id="distance"
                name="distance"
                min="0"
                max="250"
                step="0.1"
                defaultValue={maxDistance ?? 20}
                onChange={handleDistanceChange}
                className="w-full p-2 accent-black dark:accent-white"
              />
              <input
                type="number"
                name="distance_number"
                min="0"
                max="250"
                placeholder="km"
                value={maxDistance}
                onChange={handleDistanceChange}
                className="mt-2 w-full rounded-[10px] border border-gray-300 p-2 dark:bg-[#1f2937]"
              />
            </div>
            <div className="mt-6 flex gap-2">
              <button
                className="w-full rounded-[10px] bg-black py-2 text-white dark:bg-white/20"
                onClick={toggleModal}
              >
                {t('applyFilters')}
              </button>

              <button
                className="w-full rounded-lg bg-gray-300 py-2 text-black"
                onClick={clearFilters}
              >
                {t('clearFilters')}
              </button>
             
          
            </div>
           
            <div className="flex justify-center mt-3 z-50">
              <RateUsButton />
            </div>
          </div>
          
        </div>
      )}

      
    </div>
  )
}

export default MapFilterMobile
