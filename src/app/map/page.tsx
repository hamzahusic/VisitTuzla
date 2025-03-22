'use client'

import AllLocationsDesktop from '@/components/AllLocationsDesktop'
import LocationMobile from '@/components/LocationMobile'
import LocationPermission from '@/components/LocationPermision'
import MapFilterDesktop from '@/components/MapFilterDesktop'
import MapFilterMobile from '@/components/MapFilterMobile'
import Navbar from '@/components/Navbar'
import { useSession } from 'next-auth/react'
import dynamic from 'next/dynamic'
import { useState } from 'react'

const LocationsMap = dynamic(() => import('@/components/LocationsMap'), {
  ssr: false,
})

const Map = () => {
  const { status } = useSession()

  const [userLocation, setUserLocation] = useState<{
    latitude?: number
    longitude?: number
  } | null>(null)

  if (status === 'loading') {
    return <div>Loading...</div>
  }
  console.log('User location : ', userLocation)

  return (
    <>
      <LocationPermission setUserLocation={setUserLocation} />
      <Navbar />
      <MapFilterMobile />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_2fr_auto]">
        <MapFilterDesktop userLocation={userLocation} />
        <div className="absolute bottom-0 left-0 right-0 top-0 z-0 pt-[140px] md:relative md:z-auto md:pt-[10px] lg:w-full lg:max-w-[40vw]">
          <LocationsMap />
        </div>
        <LocationMobile
          img={
            'https://korpa.ba/restaurant_uploads/xPmRQhTtJ22lDRkP9J2FRimwfnmZxHiD.jpg'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={false}
          time={'until 7AM'}
          rating={3.9}
          price={10}
          description={
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, including versions of ....'
          }
          images={[
            'https://tztz.ba/ba/wp-content/uploads/2023/05/PANSION-HUKIC%CC%81-5.jpg',
            'https://korpa.ba/restaurant_uploads/xPmRQhTtJ22lDRkP9J2FRimwfnmZxHiD.jpg',
          ]}
        />
        <AllLocationsDesktop />
      </div>
    </>
  )
}

export default Map
