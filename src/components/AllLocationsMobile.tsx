'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useEstablishmentContext } from './EstablishmentsContext'
import LocationMobile from './LocationMobile'
import { useState } from 'react'

const AllLocationsMobile = () => {
  const { establishments, selectedType } = useEstablishmentContext()
  const [isLocationView, setLocationView] = useState(false)

  const [emblaRef] = useEmblaCarousel({
    skipSnaps: false,
    align: 'start',
    containScroll: 'trimSnaps',
  })

  const filtered = selectedType
    ? establishments.filter(
        (e) => e.type.toLowerCase() === selectedType.toLowerCase()
      )
    : establishments

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[998] h-fit rounded-t-[20px] md:hidden">
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {filtered.map((establishment, index) => (
            <div
              key={index}
              className="embla__slide min-w-0 flex-[0_0_100%] cursor-pointer bg-white dark:bg-[#1e293b]"
            >
              <LocationMobile
                locationData={establishment}
                isLocationView={isLocationView}
                setLocationView={setLocationView}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllLocationsMobile
