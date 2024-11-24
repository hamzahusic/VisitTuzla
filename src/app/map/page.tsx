import AllLocationsDesktop from '@/components/AllLocationsDesktop'
import LocationMobile from '@/components/LocationMobile'
import LocationsMap from '@/components/LocationsMap'
import MapFilterDesktop from '@/components/MapFilterDesktop'
import MapFilterMobile from '@/components/MapFilterMobile'
import Navbar from '@/components/Navbar'

const Map = () => {
  return (
    <>
      <Navbar />
      <MapFilterMobile />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_2fr_auto]">
        <MapFilterDesktop />
        <LocationsMap />
        <LocationMobile
          img={
            'https://scontent.ftzl2-1.fna.fbcdn.net/v/t39.30808-6/398405103_827761465811631_4744891284945814316_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=bxGdw7cQ8isQ7kNvgHxWP7N&_nc_zt=23&_nc_ht=scontent.ftzl2-1.fna&_nc_gid=Ay2cW1zBOuoNHRWH63wEpBw&oh=00_AYBddX7xTeY_hFUH83K5M87Ov77aCAy6wY6TeIlDCHj8kA&oe=6747D811'
          }
          name={'Pekara Hukic'}
          address={'Gradska 57, Tuzla 75000'}
          isOpen={false}
          time={'until 7AM'}
          rating={3.9}
          price={10}
          description={
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, including versions of ....'
          }
          images={[
            'https://tztz.ba/ba/wp-content/uploads/2023/05/PANSION-HUKIC%CC%81-5.jpg',
            'https://scontent.ftzl2-1.fna.fbcdn.net/v/t39.30808-6/398405103_827761465811631_4744891284945814316_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=bxGdw7cQ8isQ7kNvgHxWP7N&_nc_zt=23&_nc_ht=scontent.ftzl2-1.fna&_nc_gid=Ay2cW1zBOuoNHRWH63wEpBw&oh=00_AYBddX7xTeY_hFUH83K5M87Ov77aCAy6wY6TeIlDCHj8kA&oe=6747D811',
          ]}
        />
        <AllLocationsDesktop />
      </div>
    </>
  )
}

export default Map
