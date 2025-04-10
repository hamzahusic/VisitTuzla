"use client"

import React, { useState } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'

const MapFilterMobile = () => {
    const { selectedType, setSelectedType, averagePrice, setAveragePrice } = useEstablishmentContext()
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

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen)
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



      {/* Modal for Price and Distance Filters */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm w-full">
            <h2 className="text-lg font-bold mb-4">Filters</h2>

            {/* Price Filter */}
            <div className="mb-4">
              <label className="block mb-2" htmlFor="price">
                Average Price (BAM)
              </label>
              <input
                type="number"
                id="price"
                value={averagePrice}
                onChange={handlePriceChange}
                className="w-full p-2 border border-gray-300 rounded"
                placeholder="Enter price"
              />
            </div>

           

            {/* Apply Filters Button */}
            <button
              className="w-full bg-black text-white py-2 rounded-lg"
              onClick={toggleModal}
            >
              Apply Filters
            </button>

            {/* Close Modal */}
            <button
              className="absolute top-2 right-2 text-xl"
              onClick={toggleModal}
            >
              X
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MapFilterMobile
