import LocationCard from './LocationCard'

const AllLocationsDesktop = () => {
  return (
    <div className="hidden max-w-[390px] pl-[20px] pr-[25px] lg:block">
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
      <div className="scrollbar-hide max-h-[700px] overflow-y-scroll">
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
            'https://scontent.ftzl2-1.fna.fbcdn.net/v/t39.30808-6/398405103_827761465811631_4744891284945814316_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=bxGdw7cQ8isQ7kNvgHxWP7N&_nc_zt=23&_nc_ht=scontent.ftzl2-1.fna&_nc_gid=Ay2cW1zBOuoNHRWH63wEpBw&oh=00_AYBddX7xTeY_hFUH83K5M87Ov77aCAy6wY6TeIlDCHj8kA&oe=6747D811'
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
            'https://tztz.ba/ba/wp-content/uploads/2023/05/PANSION-HUKIC%CC%81-5.jpg'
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
