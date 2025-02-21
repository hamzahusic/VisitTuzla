import LocationCard from './LocationCard'

const AllLocationsDesktop = () => {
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
            className="border-none outline-none"
            defaultValue={'newest'}
          >
            <option value="newest">newest</option>
            <option value="low_to_high">price lowest</option>
            <option value="high_to_low">price highest</option>
          </select>
        </div>
      </div>
      <div className="custom-scrollbar max-h-[700px] w-fit overflow-y-scroll pr-2">
        <LocationCard
          img={
            'https://tztz.ba/ba/wp-content/uploads/2023/05/PANSION-HUKIC%CC%81-5.jpg'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={true}
          time={'until 10PM'}
          rating={4.7}
          price={10}
        />
        <LocationCard
          img={
            'https://korpa.ba/restaurant_uploads/xPmRQhTtJ22lDRkP9J2FRimwfnmZxHiD.jpg'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={false}
          time={'until 7AM'}
          rating={3.9}
          price={10}
        />
        <LocationCard
          img={
            'https://tuzlanski.ba/wp-content/uploads/2021/09/hukic-pizze-3-1.jpg'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={true}
          time={'until 10PM'}
          rating={4.7}
          price={10}
        />
        <LocationCard
          img={
            'https://tuzlanski.ba/wp-content/uploads/2021/09/hukic-pizze-5.jpg'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={true}
          time={'until 10PM'}
          rating={4.7}
          price={10}
        />
      </div>
    </div>
  )
}

export default AllLocationsDesktop
