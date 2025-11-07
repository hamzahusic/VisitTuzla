import Image from 'next/image'
import starIcon from '../assets/icons/star.png'
import arrowIcon from '../assets/icons/arrow.png'
import arrowIconWhite from '../assets/icons/arrow-white.png'
import { useTranslation } from 'react-i18next'

type LocationCardProps = {
  img: string
  name: string
  address: string
  isOpen: boolean
  time: string
  rating: number
  price: number
}

const LocationCard = ({
  img,
  name,
  address,
  isOpen,
  time,
  rating,
  price,
}: LocationCardProps) => {

  const { t } = useTranslation()

  return (
    <div className="mb-5 cursor-pointer border-b border-[#C9C9C9]/50 pb-5">
      <img
        src={img}
        width={344}
        height={180}
        className="max-h-[180px] max-w-[344px] rounded-[20px] object-cover"
        alt={t('location.imageAlt')}
      />
      <div className="mt-[15px] flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-black/80 dark:text-white">{address}</p>
          <p className="text-sm">
            <span className={isOpen ? 'text-[#118FF0]' : 'text-[#F01115]'}>
              {isOpen ? t('location.openNow') : t('location.closedNow')}
            </span>
            {time}
          </p>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 font-semibold">
                {t('location.openComments')}
              <Image
                src={arrowIcon}
                width={15}
                height={15}
                alt="Open comments icon"
                className="-rotate-90 block dark:hidden"
              />
              <Image
                src={arrowIconWhite}
                width={15}
                height={15}
                alt="Open comments icon white"
                className="-rotate-90 hidden dark:block"
              />
            </button>
            <p className="flex items-center">
              <Image
                src={starIcon}
                width={20}
                height={20}
                alt="Review star icon"
              />
              {rating.toFixed(2)}
            </p>
          </div>
        </div>
        <p className="rounded-[20px] bg-[#D9D9D9]/30 p-5">
          <span className="font-bold">{t('location.avg')}</span> {price}KM
        </p>
      </div>
    </div>
  )
}

export default LocationCard
