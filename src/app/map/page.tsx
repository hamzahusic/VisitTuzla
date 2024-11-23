import MapFilterDesktop from '@/components/MapFilterDesktop'
import MapFilterMobile from '@/components/MapFilterMobile'
import Navbar from '@/components/Navbar'

const Map = () => {
  return (
    <>
      <Navbar />
      <MapFilterMobile />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_2fr_1fr]">
        <MapFilterDesktop />
        <div className="bg-blue-400">Two</div>
        <div className="hidden bg-green-400 lg:block">Three</div>
      </div>
    </>
  )
}

export default Map
