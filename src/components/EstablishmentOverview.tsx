'use client'

import useEmblaCarousel from 'embla-carousel-react'
import Arrow from '@/assets/icons/arrow-white.png'
import NavigationIcon from '@/assets/icons/Navigation.png'
import { useCallback } from 'react'
import Image from 'next/image'
import { useEstablishmentContext } from './EstablishmentsContext'
import PostComments from './PostComments'
import Review from './Review'
import { useSession } from 'next-auth/react'
import ReviewBlur from './ReviewBlur'
import { useGeoLocation } from '@/utils/useGeolocations'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTranslatedDescription } from '@/hooks/useTranslatedDescription'

const EstablishmentOverview = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
  const { data: session } = useSession()
  const { location } = useGeoLocation()
  const {
    establishmentOverview,
    setCurrentEstablishment,
    setEstablishmentsOverview,
  } = useEstablishmentContext()

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev()
    }
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext()
    }
  }, [emblaApi])

  const handleGetDirection = () => {
    setCurrentEstablishment(establishmentOverview)
    setEstablishmentsOverview(undefined)
  }

  const { t } = useTranslation()
  const translatedDescription = useTranslatedDescription(establishmentOverview)

  return (
    <div className="scrollbar-hide max-h-[600px] overflow-scroll px-4 pb-4 pt-[20px] max-[767px]:max-h-[82vh] max-[375px]:max-w-[300px] max-[375px]:pl-1 max-[375px]:pr-1">
      {establishmentOverview && establishmentOverview.type === 'airport' ? (
        <div className="mb-4 flex w-full items-center justify-center">
          <Link
            href="/airport"
            className="flex flex-1 items-center justify-start gap-1 rounded-[10px] border border-[#118FF0] bg-[#E0F3FF] p-4 px-[10px] py-[5px] text-[#118FF0] hover:underline"
          >
            {t('location.airportMessage')}
            <ArrowRight size={20} />
          </Link>
        </div>
      ) : null}
      <div>
        {/* Embla, description and review*/}
        <div className="items-center justify-between md:flex md:gap-[32px]">
          {establishmentOverview ? (
            <div className="relative">
              <div
                className="embla max-h-[247px] max-w-[422px] rounded-[10px] object-cover"
                ref={emblaRef}
              >
                <div className="embla__container">
                  {establishmentOverview.images.map((establishment) => (
                    <div
                      className="embla__slide"
                      key={establishment + new Date().getMilliseconds()}
                    >
                      <img src={establishment} alt="establishment image" />
                    </div>
                  ))}
                </div>
              </div>
              <button
                className="embla__prev absolute left-0 top-[40%] rounded-full border border-black/20 bg-black/25 p-[12px_14px_12px_12px]"
                onClick={scrollPrev}
              >
                <Image
                  src={Arrow}
                  width={30}
                  height={30}
                  alt="Arrow icon left"
                />
              </button>
              <button
                className="embla__next absolute right-0 top-[40%] rounded-full border border-black/20 bg-black/25 p-[12px_12px_12px_14px]"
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
            </div>
          ) : (
            <img
              src="/no-image-available.jpg"
              alt="No image available"
              className="max-h-[247px] max-w-[422px] rounded-[10px] object-cover"
            />
          )}
          <div className="mt-3 w-full max-w-[330px] md:mt-0">
            <div>
              <p className="mb-[14px] font-semibold">
                {t('location.descriptionTitle')}
              </p>
              <p>
                {translatedDescription
                  ? translatedDescription
                  : t('location.noDescription')}
              </p>
            </div>
            <div className="mt-[12px]">
              {/*#ffdf00*/}
              {session ? (
                <div className="inline-flex items-center gap-2">
                  <p>{t('location.leaveStarReview')}</p>{' '}
                  <Review post={establishmentOverview} />
                </div>
              ) : (
                <ReviewBlur />
              )}
            </div>
          </div>
        </div>
        {/* Comments*/}
        <div className="max-w-[422px] pt-[32px]">
          <PostComments post={establishmentOverview} />
        </div>
      </div>
      <div className="mt-3 flex justify-end md:mt-0">
        <button
          className={`${location ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'} flex items-center justify-center gap-[10px] rounded-[10px] bg-[#118FF0] py-[10px] pl-[30px] pr-[23px] text-[15px] text-white`}
          onClick={handleGetDirection}
          disabled={location ? false : true}
        >
          {t('location.getDirections')}
          <Image
            src={NavigationIcon}
            width={18}
            height={18}
            alt="Navigation icon"
          />
        </button>
      </div>
    </div>
  )
}

export default EstablishmentOverview
