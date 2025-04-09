'use client'

import AllLocationsDesktop from '@/components/AllLocationsDesktop'
import { EstablishmentProvider, useEstablishmentContext } from '@/components/EstablishmentsContext'
import { LocationProvider } from '@/components/LocationContext'
import LocationMobile from '@/components/LocationMobile'
import LocationPermission from '@/components/LocationPermision'
import MapFilterDesktop from '@/components/MapFilterDesktop'
import MapFilterMobile from '@/components/MapFilterMobile'
import Navbar from '@/components/Navbar'
import { useSession } from 'next-auth/react'
import dynamic from 'next/dynamic'

const LocationsMap = dynamic(() => import('@/components/LocationsMap'), {
  ssr: false,
})


const FilteredMobileLocations = () => {
  const { filteredEstablishments, selectedType } = useEstablishmentContext()

  const formattedLocations = filteredEstablishments.map((est) => ({
    name: est.name,
    address: est.address,
    isOpen: true, 
    time: `${est.open_time} - ${est.close_time}`,
    rating: est.rating,
    price: est.average_price,
    description: est.description,
    images: est.images,
  }))

  if(!selectedType) return
  
  return <LocationMobile locations={formattedLocations} />
}

const Map = () => {
  const { status } = useSession()

  if (status === 'loading') {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="loader"></div>
      </div>
    )
  }

  return (
    <LocationProvider>
      <LocationPermission />
      <Navbar />
      <EstablishmentProvider>
        <MapFilterMobile />
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_2fr_auto]">
          <MapFilterDesktop />
          <div className="absolute bottom-0 left-0 right-0 top-0 z-0 min-w-[-webkit-fill-available] overflow-hidden rounded-xl pt-[140px] md:relative md:z-auto md:pt-[10px] lg:w-full">
            <LocationsMap />
          </div>
          <FilteredMobileLocations />
          <AllLocationsDesktop />
        </div>
      </EstablishmentProvider>
    </LocationProvider>
  )
}

export default Map
