'use client'
import { isOpen } from '@/utils/calculateIsOpen'
import { useEstablishmentContext } from './EstablishmentsContext'
import LocationCard from './LocationCard'
import { useState, useMemo } from 'react' 
import { useTranslation } from 'react-i18next'

const AllLocationsDesktop = () => {
  const {
    filteredEstablishments, 
    setEstablishmentsOverview,
  } = useEstablishmentContext()
  const [sortBy, setSortBy] = useState('rating')

  const displayedEstablishments = useMemo(() => {
    const sorted = [...filteredEstablishments] 
    if (sortBy === 'low_to_high') {
      sorted.sort((a, b) => a.average_price - b.average_price)
    } else if (sortBy === 'high_to_low') {
      sorted.sort((a, b) => b.average_price - a.average_price)
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    }
  
    return sorted
  }, [filteredEstablishments, sortBy])

  const { t } = useTranslation()

  return (
    <div className="hidden max-w-[400px] pl-[20px] pr-[25px] xl:block">
      <div className="mb-[18px] mt-[10px] flex flex-col gap-2">
        <h2 className="text-lg">{t('location.title')}</h2>
        <div>
          <label htmlFor="sort" className="font-bold">
              {t('location.sortBy')}
          </label>
          <select
            name="sort"
            id="sort"
            className="border-none outline-none dark:bg-[#213343] bg-white"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="low_to_high">{t('location.sort.lowToHigh')}</option>
            <option value="high_to_low">{t('location.sort.highToLow')}</option>
            <option value="rating">{t('location.sort.rating')}</option>
            {/* <option value="distance">distance (close to far)</option> */}
          </select>
        </div>
      </div>
      <div className="custom-scrollbar max-h-[700px] w-fit overflow-y-scroll pr-2">
        {displayedEstablishments.length > 0 ? ( 
          displayedEstablishments.map((establishment) => (
            <div
              key={establishment.id}
              onClick={() => setEstablishmentsOverview(establishment)}
            >
              <LocationCard
                img={String(establishment.images[0])}
                name={establishment.name}
                address={establishment.address}
                isOpen={isOpen(establishment.close_time)}
                time={
                  ' ' + t('location.until') + ' ' +
                  (isOpen(establishment.close_time)
                    ? String(establishment.close_time).slice(0, 5) + 'PM'
                    : String(establishment.open_time).slice(0, 5) + 'AM')
                }
                rating={establishment.rating ?? 0}
                price={establishment.average_price}
              />
            </div>
          ))
        ) : (
          <div className="flex min-h-[200px] w-[355px] items-center justify-center rounded-lg border-gray-300 bg-white p-4 text-center dark:bg-[#213343]">
            <p className="text-sm text-gray-500">{t('location.noLocations')}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AllLocationsDesktop
