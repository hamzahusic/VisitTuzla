'use client'

import Image from 'next/image'
import starIcon from '../assets/icons/star.png'
import arrowIcon from '../assets/icons/arrow.png'
import { type Dispatch, type SetStateAction } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'
import type { Establishment } from '@/types/types'
import { isOpen } from '@/utils/calculateIsOpen'

const LocationMobile = ({
  locationData,
  isLocationView,
  setLocationView,
}: {
  locationData: Establishment | undefined
  isLocationView: boolean
  setLocationView: Dispatch<SetStateAction<boolean>>
}) => {
  const { setCurrentEstablishment, setEstablishmentsOverview } =
    useEstablishmentContext()

  const setMobileView = () => {
    setLocationView(!isLocationView)
  }

  const handleCalculateDirections = (loc: Establishment) => {
    if (loc) {
      setMobileView()
      setCurrentEstablishment(loc)
    }
  }

  if (!locationData) return null

  return (
    <div
      className={`w-full bg-white transition-all duration-300 ease-in-out ${isLocationView ? 'h-auto' : 'h-[100px]'} overflow-hidden dark:bg-slate-800`}
    >
      {isLocationView && (
        <div className="w-full bg-[#118FF0] py-2 text-center text-white">
          Swipe left or right to browse
        </div>
      )}
      <div className="p-5">
        <button className="flex items-center gap-2" onClick={setMobileView}>
          <Image
            src={arrowIcon}
            width={20}
            height={20}
            alt="Open location"
            className={`${isLocationView ? '-rotate-90' : 'rotate-90'} dark:invert`}
          />
          {isLocationView ? 'Close' : 'Open'}
        </button>
        <div className="mt-[5px] flex items-center justify-between">
          <div>
            <h3 className="max-w-[200px] text-lg font-semibold">
              {locationData.name}
            </h3>
            <p className="my-1 max-w-[220px] text-sm text-black/80 dark:text-white">
              {locationData.address}
            </p>
            <p className="flex items-center gap-1 text-sm">
              <span
                className={
                  isOpen(locationData.close_time)
                    ? 'text-[#118FF0]'
                    : 'text-[#F01115]'
                }
              >
                {isOpen(locationData.close_time) ? 'Open ' : 'Closed '}
              </span>
              {'until ' +
                (isOpen(locationData.close_time)
                  ? String(locationData.close_time).slice(0, 5) + 'PM'
                  : String(locationData.open_time).slice(0, 5) + 'AM')}
              <span className="flex items-center">
                <Image
                  src={starIcon}
                  width={20}
                  height={20}
                  alt="Review star icon"
                />
                {Number.isFinite(Number(locationData.rating))
                  ? Number(locationData.rating).toFixed(2)
                  : 'No ratings'}
              </span>
            </p>
          </div>
          <p className="rounded-[20px] bg-[#D9D9D9]/30 p-5">
            <span className="font-bold">Avg.</span> {locationData.average_price}
            KM
          </p>
        </div>
        {isLocationView && (
          <>
            <div>
              <p className="my-3 text-sm">
                {locationData.description?.substring(0, 200)}...
              </p>
              <div className="relative mx-auto h-[200px] max-w-[450px] rounded-[20px]">
                <img
                  className="h-full w-full rounded-[20px] object-cover"
                  src={locationData.images[0]}
                  alt="Location image"
                />
              </div>
            </div>
            <button
              className="mt-5 w-full rounded-[10px] border border-[#118FF0] py-3 text-lg font-bold text-[#118FF0]"
              onClick={() => setEstablishmentsOverview(locationData)}
            >
              Establishment details
            </button>
            <button
              className="mt-2 w-full rounded-[10px] bg-[#118FF0] py-3 text-lg font-bold text-white"
              onClick={() => handleCalculateDirections(locationData)}
            >
              Get directions
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default LocationMobile
