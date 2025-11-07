'use client'

import Image from 'next/image'
import starIcon from '../assets/icons/star.png'
import arrowIcon from '../assets/icons/arrow.png'
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { useEstablishmentContext } from './EstablishmentsContext'
import type { Establishment } from '@/types/types'
import { isOpen } from '@/utils/calculateIsOpen'
import { useTranslation } from 'react-i18next'


interface TranslationResponse {
  responseData: {
    translatedText: string
  }
}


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



  const [translatedDescription, setTranslatedDescription] = useState<string>('')
  const { t, i18n } = useTranslation()

  


  useEffect(() => {
    if (!locationData?.description) return

    const translate = async () => {
      if (i18n.language === 'german') {
        try {
          const res = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
              locationData.description
            )}&langpair=en|de`
          )
          const data = (await res.json()) as TranslationResponse
          setTranslatedDescription(data.responseData.translatedText)
        } catch {
          setTranslatedDescription(locationData.description) // fallback
        }
      } else {
        setTranslatedDescription(locationData.description)
      }
    }

    void translate()
  }, [i18n.language, locationData?.description])

    if (!locationData) return null


  return (
    <div
      className={`w-full bg-white transition-all duration-300 ease-in-out ${isLocationView ? 'h-auto' : 'h-[100px]'} overflow-hidden dark:bg-slate-800`}
    >
      {isLocationView && (
        <div className="w-full bg-[#118FF0] py-2 text-center text-white">
          {t('location.swipe')}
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
          {isLocationView ? t('location.close') : t('location.open')}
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
                {isOpen(locationData.close_time) ? t('location.openNow'): t('location.closedNow')}
              </span>
              { ' ' + t('location.until') + ' ' +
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
                  : t('location.noRatings')}
              </span>
            </p>
          </div>
          <p className="rounded-[20px] bg-[#D9D9D9]/30 p-5">
            <span className="font-bold">{t('location.avg')}</span> {locationData.average_price}
            KM
          </p>
        </div>
        {isLocationView && (
          <>
            <div>
              <p className="my-3 text-sm">
                {translatedDescription?.substring(0, 200)}...
              </p>
              <div className="relative mx-auto h-[200px] max-w-[450px] rounded-[20px]">
                <img
                  className="h-full w-full rounded-[20px] object-cover"
                  src={locationData.images[0]}
                  alt={t('location.imageAlt')}
                />
              </div>
            </div>
            <button
              className="mt-5 w-full rounded-[10px] border border-[#118FF0] py-3 text-lg font-bold text-[#118FF0]"
              onClick={() => setEstablishmentsOverview(locationData)}
            >
                {t('location.details')}
            </button>
            <button
              className="mt-2 w-full rounded-[10px] bg-[#118FF0] py-3 text-lg font-bold text-white"
              onClick={() => handleCalculateDirections(locationData)}
            >
                {t('location.directions')}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default LocationMobile
