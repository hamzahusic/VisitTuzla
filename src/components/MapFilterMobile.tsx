"use client"

import React, { useState } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'

const MapFilterMobile = () => {
    const { selectedType, setSelectedType } = useEstablishmentContext()


  const handleTypeSelect = (type: string) => {
    if (selectedType === type.toLowerCase()) {
      setSelectedType(null)
    } else {
      setSelectedType(type.toLowerCase())
    }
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
          className={`rounded-[10px] p-2 ${selectedType === '' ? 'bg-black text-white' : 'bg-[#E8E8E8] text-black'}`}
          onClick={() => handleTypeSelect('airport')}
        >
          Airport
        </button>
      </div>
      <button className="relative bottom-1 self-start text-3xl font-bold">
        ...
      </button>
    </div>
  )
}

export default MapFilterMobile
