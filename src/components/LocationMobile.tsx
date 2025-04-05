'use client'

import Image from 'next/image'
import starIcon from '../assets/icons/star.png'
import arrowIcon from '../assets/icons/arrow.png'
import useEmblaCarousel from 'embla-carousel-react'
import Arrow from '../assets/icons/arrow.png'
import { useCallback, useState } from 'react'

type LocationMobileProps = {
  img: string
  name: string
  address: string
  isOpen: boolean
  time: string
  rating: number
  price: number
  description: string
  images: string[]
}

const LocationMobile = ({
  name,
  address,
  isOpen,
  time,
  rating,
  price,
  description,
  images,
}: LocationMobileProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
  const [isLocationView, setLocationView] = useState(false)

  const setMobileView = () => {
    isLocationView ? setLocationView(false) : setLocationView(true)
  }

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 shadow shadow-black ${isLocationView ? 'max-h-fit' : 'max-h-[100px]'} rounded-[20px_20px_0_0] bg-white p-5 transition-all duration-300 ease-in-out dark:bg-slate-800 md:hidden`}
    >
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
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="my-1 text-sm text-black/80">{address}</p>
          <p className="flex items-center gap-1 text-sm">
            <span className={isOpen ? 'text-[#118FF0]' : 'text-[#F01115]'}>
              {isOpen ? 'Open ' : 'Closed '}
            </span>
            {time}
            <span className="flex items-center">
              <Image
                src={starIcon}
                width={20}
                height={20}
                alt="Review star icon"
              />
              {rating}
            </span>
          </p>
        </div>
        <p className="rounded-[20px] bg-[#D9D9D9]/30 p-5">
          <span className="font-bold">Avg.</span> {price}KM
        </p>
      </div>
      <div>
        <p className="my-3 text-sm">{description?.substring(0, 200)}...</p>
        <div
          className="embla mx-auto max-h-[200px] max-w-[450px] rounded-[20px]"
          ref={emblaRef}
        >
          <div className="embla__container">
            {images.map((image, index) => (
              <img
                key={index}
                className="embla__slide object-cover"
                src={image}
                alt="Location image"
              />
            ))}
          </div>
        </div>
        <div>
          <button
            className={`embla__prev absolute left-[10px] top-[55%] rounded-full border border-black/50 bg-white p-[12px_14px_12px_12px] ${isLocationView ? 'block' : 'hidden'} dark:border-white/30 dark:bg-white/20`}
            onClick={scrollPrev}
          >
            <Image
              src={Arrow}
              width={30}
              height={30}
              alt="Arrow icon left"
              className="dark:invert"
            />
          </button>
          <button
            className={`embla__next absolute right-[10px] top-[55%] rounded-full border border-black/50 bg-white p-[12px_12px_12px_14px] ${isLocationView ? 'block' : 'hidden'} dark:border-white/30 dark:bg-white/20`}
            onClick={scrollNext}
          >
            <Image
              src={Arrow}
              width={30}
              height={30}
              alt="Arrow icon right"
              className="rotate-180 dark:invert"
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
          className="-rotate-90 dark:invert"
        />
      </button>

      <button className="mt-5 w-full rounded-[10px] bg-[#118FF0] py-3 text-lg font-bold text-white">
        Get directions
      </button>
    </div>
  )
}

export default LocationMobile
