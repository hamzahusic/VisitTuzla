'use client'

import AllLocationsDesktop from '@/components/AllLocationsDesktop'
import AllLocationsMobile from '@/components/AllLocationsMobile'
import { EstablishmentProvider } from '@/components/EstablishmentsContext'
import LocationPermission from '@/components/LocationPermision'
import MapFilterDesktop from '@/components/MapFilterDesktop'
import MapFilterMobile from '@/components/MapFilterMobile'
import Navbar from '@/components/Navbar'
import RateUsButton from '@/components/RateUsButton'
import { useSession } from 'next-auth/react'
import dynamic from 'next/dynamic'

const LocationsMap = dynamic(() => import('@/components/LocationsMap'), {
  ssr: false,
})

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
    <>
      <LocationPermission />
      <EstablishmentProvider>
        <Navbar />
        <MapFilterMobile />
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_2fr_auto]">
          <MapFilterDesktop />
          <div className="z-50 h-[80vh] w-full min-w-[-webkit-fill-available] rounded-xl md:h-full md:overflow-hidden">
            <LocationsMap />
          </div>
          <AllLocationsMobile />
          <AllLocationsDesktop />
        </div>
         <div className="fixed mt-4 left-1/2 -translate-x-1/2 z-50">
          <RateUsButton />
        </div>
      </EstablishmentProvider>
    </>
  )
}

export default Map
