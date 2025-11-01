'use client'

import React, { useState } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'
import Image from 'next/image'
import Link from 'next/link'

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

  return (
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-[10px] md:hidden">
      <div className="scrollbar-hide z-50 flex items-center gap-2 overflow-y-scroll pb-2">
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'bakery' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('bakery')}
        >
          Bakery
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'caffe' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('caffe')}
        >
          Cafe
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'restaurant' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('restaurant')}
        >
          Restaurant
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'souvenirs' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('souvenirs')}
        >
          Souvenirs
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hotel' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('hotel')}
        >
          Hotel
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'airport' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          Airport
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'mall' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('mall')}
        >
          Mall
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hospital' ? 'bg-black text-white' : 'bg-[#f2f2f2] text-black dark:bg-[#384856] dark:text-white'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          Hospital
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
              aria-label="Close"
            >
              <Image
                src="/Close.svg"
                alt="Close"
                width={20}
                height={20}
                className="dark:invert"
              />
            </button>

            <div className="mt-8 flex items-center gap-2">
              <p className="s text-lg font-bold">Want to explore Tuzla?</p>

              <Link href="/get-around">
                <button className="rounded-[15px] bg-black px-[20px] py-[8px] text-[15px] text-white dark:bg-white/20">
                  Get around
                </button>
              </Link>
            </div>

            <div className="mb-4 mt-2 border-t border-gray-500 dark:border-white/30 md:mt-6" />

            <h2 className="mb-4 text-lg font-bold">Filters</h2>

            <div className="mb-4">
              <label className="mb-2 block" htmlFor="price">
                Average Price (BAM)
              </label>
              <input
                type="number"
                id="price"
                value={averagePrice}
                onChange={handlePriceChange}
                className="w-full rounded-[10px] border border-gray-300 p-2 dark:bg-[#1f2937]"
                placeholder="Enter price"
              />
            </div>

            <div className="mb-4">
              <label className="mb-2 block" htmlFor="distance">
                Maximum Distance (km)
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
                Apply Filters
              </button>

              <button
                className="w-full rounded-lg bg-gray-300 py-2 text-black"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MapFilterMobile
