'use client'

import Image from 'next/image'
import starIcon from '../assets/icons/star.png'
import arrowIcon from '../assets/icons/arrow.png'
import useEmblaCarousel from 'embla-carousel-react'
import Arrow from '../assets/icons/arrow.png'
import { useCallback, useState } from 'react'

type Location = {
  name: string
  address: string
  isOpen: boolean
  time: string
  rating: number
  price: number
  description: string
  images: string[]
}

type LocationMobileProps = {
  locations: Location[]
}

const LocationMobile = ({ locations }: LocationMobileProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
  const [isLocationView, setLocationView] = useState(false)
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0)

  if (!locations || locations.length === 0) return null

  const current = locations[currentLocationIndex]

  const setMobileView = () => {
    setLocationView((prev) => !prev)
  }


  const handlePrevLocation = () => {
    if (currentLocationIndex > 0) {
      setCurrentLocationIndex(currentLocationIndex - 1)
    }
  }

  const handleNextLocation = () => {
    if (currentLocationIndex < locations.length - 1) {
      setCurrentLocationIndex(currentLocationIndex + 1)
    }
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 shadow shadow-black ${isLocationView ? 'max-h-fit' : 'max-h-[100px]'} rounded-[20px_20px_0_0] bg-white p-5 transition-all duration-300 ease-in-out md:hidden`}
    >
      <button className="flex items-center gap-2" onClick={setMobileView}>
        <Image
          src={arrowIcon}
          width={20}
          height={20}
          alt="Open location"
          className={`${isLocationView ? '-rotate-90' : 'rotate-90'}`}
        />
        {isLocationView ? 'Close' : 'Open'}
      </button>

      {/* LOCATION INFO */}
      <div className="mt-[5px] flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{current?.name}</h3>
          <p className="my-1 text-sm text-black/80">{current?.address}</p>
          <p className="flex items-center gap-1 text-sm">
            <span className={current?.isOpen ? 'text-[#118FF0]' : 'text-[#F01115]'}>
              {current?.isOpen ? 'Open ' : 'Closed '}
            </span>
            {current?.time}
            <span className="flex items-center">
              <Image
                src={starIcon}
                width={20}
                height={20}
                alt="Review star icon"
              />
              {current?.rating}
            </span>
          </p>
        </div>
        <p className="rounded-[20px] bg-[#D9D9D9]/30 p-5">
          <span className="font-bold">Avg.</span> {current?.price}KM
        </p>
      </div>

      <div>
        <p className="my-3 text-sm">{current?.description?.substring(0, 200)}...</p>
        <div className="embla mx-auto max-h-[200px] max-w-[450px] rounded-[20px] relative">
          <div className="embla__container">
            {current?.images.map((image, index) => (
              <img
                key={index}
                className="embla__slide object-cover"
                src={image}
                alt="Location image"
              />
            ))}
          </div>

          {/* Strelice unutar iste linije sa slikama */}
          <button
            onClick={handlePrevLocation}
            disabled={currentLocationIndex === 0}
            className="embla__prev absolute left-2 top-1/2 transform -translate-y-1/2 rounded-full bg-gray-200 p-2 disabled:opacity-50 z-10"
          >
            <Image src={Arrow} width={24} height={24} alt="Prev location" />
          </button>
          <button
            onClick={handleNextLocation}
            disabled={currentLocationIndex === locations.length - 1}
            className="embla__next absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full bg-gray-200 p-2 disabled:opacity-50 z-10"
          >
            <Image
              src={Arrow}
              width={24}
              height={24}
              alt="Next location"
              className="rotate-180"
            />
          </button>
        </div>
      </div>

      <button className="mt-3 flex items-center gap-1 font-semibold">
        Open comments
        <Image
          src={arrowIcon}
          width={15}
          height={15}
          alt="Open comments icon"
          className="-rotate-90"
        />
      </button>

      <button className="mt-5 w-full rounded-[10px] bg-[#118FF0] py-3 text-lg font-bold text-white">
        Get directions
      </button>
    </div>
  )
}

export default LocationMobile