"use client"

import React, { useState } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'
import Image from 'next/image'
import Link from 'next/link'

const MapFilterMobile = () => {
    const { selectedType, setSelectedType, averagePrice, setAveragePrice, maxDistance, setMaxDistance  } = useEstablishmentContext()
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
  }

  return (
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-[10px] md:hidden">
      <div className="scrollbar-hide flex items-center gap-2 overflow-y-scroll pb-2 z-50">
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'bakery' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('bakery')}>
          Bakery
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'caffe' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('caffe')}
        >
          Cafe
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'restaurant' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('restaurant')}
        >
          Restaurant
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'souvenirs' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('souvenirs')}
        >
          Souvenirs
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hotel' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('hotel')}
        >
          Hotel
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'airport' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          Airport
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'mall' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('mall')}
        >
          Mall
        </button>
        <button
          className={`rounded-[10px] p-2 ${selectedType === 'hospital' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          Hospital
        </button>
      </div>
      <button className="relative bottom-1 self-start text-3xl font-bold z-50"
        onClick={toggleModal} 
      >
        ...
      </button>


      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center  z-[999]">
          <div className="bg-white p-6 rounded-lg max-w-sm w-full relative">
          <button className="absolute top-4 right-4 hover:opacity-80" onClick={toggleModal} aria-label="Close">
            <Image src="/Close.svg" alt="Close" width={20} height={20} />
          </button>

            <Link href="/get-around">
              <button
              className="w-full rounded-[20px] bg-blue-500 py-[14px] text-[15px] text-white mb-4 mt-4"
              >
                Get around
              </button>
            </Link>
          <div className="mb-6 mt-2 border-t border-gray-500 md:mt-6 dark:border-white/30" />

          <h2 className="text-lg font-bold mb-4">Filters</h2>

            <div className="mb-4">
              <label className="block mb-2" htmlFor="price">
                Average Price (BAM)
              </label>
              <input
                type="number"
                id="price"
                value={averagePrice}
                onChange={handlePriceChange}
                className="w-full p-2 border border-gray-300 rounded-[10px]"
                placeholder="Enter price"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2" htmlFor="distance">
                Maximum Distance (km)
              </label>
              <input
                type="range"
                id="distance"
                name="distance"
                min="0"
                max="250"
                step="0.1"
                defaultValue={maxDistance || 20}
                onChange={handleDistanceChange}
                className="w-full p-2 accent-black"
              />
              <input
                type="number"
                name="distance_number"
                min="0"
                max="250"
                placeholder="km"
                value={maxDistance}
                onChange={handleDistanceChange}
                className="w-full p-2 mt-2 border border-gray-300 rounded-[10px]"
              />
            </div>
            <div className="mt-6 flex gap-2">
              <button
                className="w-full bg-black text-white py-2 rounded-[10px]"
                onClick={toggleModal}
              >
                Apply Filters
              </button>

              <button
                className="w-full bg-gray-300 text-black py-2 rounded-lg"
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
