'use client'


import { isOpen } from '@/utils/calculateIsOpen'
import { useEstablishmentContext } from './EstablishmentsContext'
import LocationCard from './LocationCard'


const AllLocationsDesktop = () => {
  const { filteredEstablishments, setCurrentEstablishment, establishments, setEstablishmentsOverview  } = useEstablishmentContext()
  console.log(filteredEstablishments)
  console.log(establishments)

  return (
    <div className="hidden max-w-[400px] pl-[20px] pr-[25px] xl:block">
      <div className="mb-[18px] mt-[10px] flex items-start justify-between">
        <h2 className="text-lg">All locations</h2>
        <div>
          <label htmlFor="sort" className="font-bold">
            Sort by
          </label>
          <select
            name="sort"
            id="sort"
            className="border-none outline-none dark:bg-white/10"
            defaultValue={'newest'}
          >
            <option value="low_to_high">price lowest</option>
            <option value="high_to_low">price highest</option>
          </select>
        </div>
      </div>
      <div className="custom-scrollbar max-h-[700px] w-fit overflow-y-scroll pr-2">
      {filteredEstablishments.length > 0 ? (
        filteredEstablishments.map((establishment) => (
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
                "until " +
                (isOpen(establishment.close_time)
                  ? String(establishment.close_time).slice(0, 5) + "PM"
                  : String(establishment.open_time).slice(0, 5) + "AM")
              }
              rating={establishment.rating}
              price={establishment.average_price}
            />
          </div>
        ))
      ) : (
        <div className="flex min-h-[200px] w-[355px] items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-center">
          <p className="text-sm text-gray-500">No locations available.</p>
        </div>
      )}
      </div>
    </div>
  )
}

export default AllLocationsDesktop
