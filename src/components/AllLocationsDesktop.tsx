'use client'

import { isOpen } from '@/utils/calculateIsOpen'
import { useEstablishmentContext } from './EstablishmentsContext'
import LocationCard from './LocationCard'
import { useEffect, useState } from 'react'
import { useLocationContext } from './LocationContext'

const AllLocationsDesktop = () => {
  const {
    filteredEstablishments,
    setFilteredEstablishments,
    setEstablishmentsOverview,
  } = useEstablishmentContext()

  const [sortBy, setSortBy] = useState('low_to_high')
  const { location } = useLocationContext()

  const sortEstablishments = async (sortType: string, list: any[]) => {
    const sorted = [...list]

      if (sortBy === 'low_to_high') {
        sorted.sort((a, b) => a.average_price - b.average_price)
      } else if (sortBy === 'high_to_low') {
        sorted.sort((a, b) => b.average_price - a.average_price)
      } else if (sortBy === 'rating') {
        sorted.sort((a, b) => b.rating - a.rating)
      }
      // else if (sortBy === 'distance' && location) {
      //   try {
      //     // Import Leaflet only on client side
      //     if (typeof window !== 'undefined') {
      //       // Dynamic import using regular import() instead of next/dynamic
      //       const L = await import('leaflet')

      //       const userLatLng = L.latLng(
      //         location.latitude ?? 0,
      //         location.longitude ?? 0
      //       )

      //       sorted.sort((a, b) => {
      //         const distA = userLatLng.distanceTo(
      //           L.latLng(a.latitude, a.longitude)
      //         )
      //         const distB = userLatLng.distanceTo(
      //           L.latLng(b.latitude, b.longitude)
      //         )
      //         return distA - distB
      //       })
      //     }
      //   } catch (error) {
      //     console.error('Error sorting by distance:', error)
      //   }
      //}

      setFilteredEstablishments(sorted)
    }

useEffect(() => {
    void sortEstablishments(sortBy, filteredEstablishments)
  }, [sortBy])

useEffect(() => {
    void sortEstablishments(sortBy, filteredEstablishments)
  }, [filteredEstablishments])


  return (
    <div className="hidden max-w-[400px] pl-[20px] pr-[25px] xl:block">
      <div className="mb-[18px] mt-[10px] flex items-start justify-between">
        <h2 className="text-lg">All locations</h2>
        <div>
          <label htmlFor="sort" className="font-bold">
            Sort by
          </label>
          <select
            name="sort"
            id="sort"
            className="border-none outline-none dark:bg-[#213343]"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="low_to_high">price (low to high)</option>
            <option value="high_to_low">price (high to low)</option>
            <option value="rating">rating (high to low)</option>
            {/* <option value="distance">distance (close to far)</option> */}
          </select>
        </div>
      </div>
      <div className="custom-scrollbar max-h-[700px] w-fit overflow-y-scroll pr-2">
        {filteredEstablishments.length > 0 ? (
          filteredEstablishments.map((establishment) => (
            <div
              key={establishment.id}
              onClick={() => setEstablishmentsOverview(establishment)}
            >
              <LocationCard
                img={String(establishment.images[0])}
                name={establishment.name}
                address={establishment.address}
                isOpen={isOpen(establishment.close_time)}
                time={
                  'until ' +
                  (isOpen(establishment.close_time)
                    ? String(establishment.close_time).slice(0, 5) + 'PM'
                    : String(establishment.open_time).slice(0, 5) + 'AM')
                }
                rating={establishment.rating}
                price={establishment.average_price}
              />
            </div>
          ))
        ) : (
          <div className="flex min-h-[200px] w-[355px] items-center justify-center rounded-lg border-gray-300 bg-white p-4 text-center dark:bg-[#213343]">
            <p className="text-sm text-gray-500">No locations available.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AllLocationsDesktop
