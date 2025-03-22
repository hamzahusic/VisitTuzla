'use client'

import Place from '@/components/Place'
import cafeIcon from '../assets/icons/cafe.png'
import bakeryIcon from '../assets/icons/bakery.png'
import restaurantIcon from '../assets/icons/restaurant.png'
import souvenirsIcon from '../assets/icons/souvenirs.png'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import Arrow from '../assets/icons/arrow.png'
import Image from 'next/image'

interface MapFilterDesktopProps {
  userLocation: {
    latitude?: number
    longitude?: number
  } | null
}

const MapFilterDesktop = ({ userLocation }: MapFilterDesktopProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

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

  return (
    <section className="hidden max-w-[362px] pl-[20px] pr-[25px] md:block">
      <h2 className="mb-[18px] mt-[10px] text-lg">Establishments</h2>
      <div className="relative">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
            <div className="embla__slide">
              <div className="grid grid-cols-[146px_146px] gap-[25px_20px]">
                <Place icon={cafeIcon} description={'Cafe'} active={false} />
                <Place icon={bakeryIcon} description={'Bakery'} active={true} />
                <Place
                  icon={restaurantIcon}
                  description={'Restaurant'}
                  active={false}
                />
                <Place
                  icon={souvenirsIcon}
                  description={'Souvenirs'}
                  active={false}
                />
              </div>
            </div>
            <div className="embla__slide">
              <div className="grid grid-cols-[146px_146px] gap-[25px_20px]">
                <Place icon={cafeIcon} description={'Cafe'} active={false} />
                <Place icon={cafeIcon} description={'Cafe'} active={true} />
                <Place icon={cafeIcon} description={'Cafe'} active={false} />
                <Place icon={cafeIcon} description={'Cafe'} active={false} />
              </div>
            </div>
          </div>
        </div>
        {canScrollPrev && (
          <button
            className="embla__prev absolute left-[-10px] top-[40%] rounded-full border border-black/20 bg-black/5 p-[12px_14px_12px_12px]"
            onClick={scrollPrev}
          >
            <Image src={Arrow} width={30} height={30} alt="Arrow icon left" />
          </button>
        )}
        {canScrollNext && (
          <button
            className="embla__next absolute right-[-10px] top-[40%] rounded-full border border-black/20 bg-black/5 p-[12px_12px_12px_14px]"
            onClick={scrollNext}
          >
            <Image
              src={Arrow}
              width={30}
              height={30}
              alt="Arrow icon right"
              className="rotate-180"
            />
          </button>
        )}
      </div>
      <div className="mb-[35px] mt-[13px]">
        <p className="text-lg">Average price (BAM)</p>
        <input
          type="number"
          name="price"
          placeholder="8 BAM"
          className="mt-[15px] w-full rounded-[10px] border border-black px-[10px] py-[6px]"
        />
      </div>
      <div>
        <p className="text-lg">Maximum distance</p>
        <div className="mb-[40px] flex items-center justify-between gap-5">
          <input
            type="range"
            name="distance"
            className="flex-1 accent-black"
            disabled={userLocation ? false : true}
          />
          <input
            type="number"
            name="distance_number"
            placeholder="200m"
            className={`max-w-[85px] rounded-[10px] border ${userLocation ? 'border-black' : 'border-gray-200'} p-[6px]`}
            disabled={userLocation ? false : true}
          />
        </div>
      </div>
      <button className="w-full rounded-[20px] bg-black py-[14px] text-[15px] text-white">
        Apply filters
      </button>
    </section>
  )
}

export default MapFilterDesktop
