'use client'

import Place from '@/components/Place'
import cafeIcon from '../assets/icons/cafe.png'
import bakeryIcon from '../assets/icons/bakery.png'
import restaurantIcon from '../assets/icons/restaurant.png'
import souvenirsIcon from '../assets/icons/souvenirs.png'
import hotelIcon from '../assets/icons/hotel.png'
import hospitalIcon from '../assets/icons/hospital.png'
import mallIcon from '../assets/icons/shoppingCentre.png'
import airportIcon from '../assets/icons/airport.png'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState, useRef } from 'react'
import Arrow from '../assets/icons/arrow.png'
import arrowDark from '../assets/icons/arrow.png'
import Image from 'next/image'
import { useLocationContext } from './LocationContext'
import { useEstablishmentContext } from './EstablishmentsContext'
import { useTranslation } from 'react-i18next'

const MapFilterDesktop = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const { location } = useLocationContext()
  const {
    selectedType,
    setSelectedType,
    averagePrice,
    setAveragePrice,
    setMaxDistance,
    setCurrentEstablishment,
  } = useEstablishmentContext()

  const distanceInputRef = useRef<HTMLInputElement>(null)
  const distanceNumberRef = useRef<HTMLInputElement>(null)

  const updateScrollButtons = () => {
    if (emblaApi) {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
    }
  }

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev()
      updateScrollButtons()
    }
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext()
      updateScrollButtons()
    }
  }, [emblaApi])

  useEffect(() => {
    if (emblaApi) {
      updateScrollButtons()
    }
  }, [emblaApi])

  const handleTypeSelect = (type: string) => {
    if (selectedType === type.toLowerCase()) {
      setSelectedType(null)
    } else {
      setSelectedType(type.toLowerCase())
    }
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const price = e.target.value
    if (Number(price) < 0) return
    setAveragePrice(price)
  }

  const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const distance = e.target.value
    setMaxDistance(distance)

    // Update the other distance input to match
    if (e.target.name === 'distance' && distanceNumberRef.current) {
      distanceNumberRef.current.value = distance
    } else if (
      e.target.name === 'distance_number' &&
      distanceInputRef.current
    ) {
      distanceInputRef.current.value = distance
    }
  }

  const clearAllFilters = () => {
    setSelectedType(null)
    setAveragePrice('')
    setMaxDistance('')
    setCurrentEstablishment(undefined)

    // Reset distance inputs
    if (distanceInputRef.current) {
      distanceInputRef.current.value = '200'
    }
    if (distanceNumberRef.current) {
      distanceNumberRef.current.value = ''
    }
  }

    const { t } = useTranslation()


  return (
    <section className="hidden max-w-[362px] pl-[20px] pr-[25px] md:block">
      <h2 className="mb-[18px] mt-[10px] text-lg">{t('establishments')}</h2>
      <div className="relative">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
            <div className="embla__slide">
              <div className="grid grid-cols-[146px_146px] gap-[25px_20px]">
                <div onClick={() => handleTypeSelect('caffe')}>
                  <Place
                    icon={cafeIcon}
                    description={t('cafe')}
                    active={selectedType === 'caffe'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('bakery')}>
                  <Place
                    icon={bakeryIcon}
                    description={t('bakery')}
                    active={selectedType === 'bakery'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('restaurant')}>
                  <Place
                    icon={restaurantIcon}
                    description={t('restaurant')}
                    active={selectedType === 'restaurant'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('souvenirs')}>
                  <Place
                    icon={souvenirsIcon}
                    description={t('souvenirs')}
                    active={selectedType === 'souvenirs'}
                  />
                </div>
              </div>
            </div>
            <div className="embla__slide">
              <div className="grid grid-cols-[146px_146px] gap-[25px_20px]">
                <div onClick={() => handleTypeSelect('hotel')}>
                  <Place
                    icon={hotelIcon}
                    description={t('hotel')}
                    active={selectedType === 'hotel'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('hospital')}>
                  <Place
                    icon={hospitalIcon}
                    description={t('hospital')}
                    active={selectedType === 'hospital'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('mall')}>
                  <Place
                    icon={mallIcon}
                    description={t('mall')}
                    active={selectedType === 'mall'}
                  />
                </div>
                <div onClick={() => handleTypeSelect('airport')}>
                  <Place
                    icon={airportIcon}
                    description={t('airport.airport')}
                    active={selectedType === 'airport'}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {canScrollPrev && (
          <button
            className="embla__prev absolute left-[-10px] top-[40%] rounded-full border border-black/20 bg-black/5 p-[12px_14px_12px_12px] dark:border-white/30 dark:bg-white/10"
            onClick={scrollPrev}
          >
            <Image
              src={Arrow || '/placeholder.svg'}
              width={30}
              height={30}
              alt="Arrow icon left"
              className="dark:invert"
            />
          </button>
        )}
        {canScrollNext && (
          <button
            className="embla__next absolute right-[-10px] top-[40%] rounded-full border border-black/20 bg-black/5 p-[12px_12px_12px_14px] dark:border-white/30 dark:bg-white/10"
            onClick={scrollNext}
          >
            <Image
              src={arrowDark}
              width={30}
              height={30}
              alt="Arrow icon right"
              className="block rotate-180 dark:invert"
            />
          </button>
        )}
      </div>
      <div className="mb-[35px] mt-[13px]">
        <p className="text-lg">{t('averagePrice')} (BAM)</p>
        <input
          type="number"
          name="price"
          placeholder="BAM"
          value={averagePrice || ''}
          onChange={handlePriceChange}
          min="0"
          className="mt-[15px] w-full rounded-[10px] border border-black bg-white px-[10px] py-[6px] text-black placeholder-gray-500 dark:border-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
        />
      </div>
      <div>
        <p className="text-lg">{t('maxDistance')}  (km) </p>
        <div className="mb-[40px] flex items-center justify-between gap-5">
          <input
            type="range"
            name="distance"
            min="0"
            max="250"
            step="0.1"
            defaultValue="20"
            className="z-50 flex-1 accent-black"
            disabled={!location}
            onChange={handleDistanceChange}
            ref={distanceInputRef}
          />

          <input
            type="number"
            name="distance_number"
            min="0"
            max="250"
            placeholder="km"
            className={`z-50 max-w-[85px] rounded-[10px] border bg-white text-black placeholder-gray-500 dark:border-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 ${
              location ? 'border-black' : 'border-gray-200'
            } p-[6px]`}
            disabled={!location}
            onChange={handleDistanceChange}
            ref={distanceNumberRef}
          />
        </div>
      </div>
      <button
        className="dark:border-[hsla(0, 0%, 100%, .3)] mb-4 w-full rounded-[20px] bg-black py-[14px] text-[16px] text-white dark:border dark:bg-white/20"
        onClick={clearAllFilters}
      >
        {t('clearFilters')}
      </button>
    </section>
  )
}

export default MapFilterDesktop
