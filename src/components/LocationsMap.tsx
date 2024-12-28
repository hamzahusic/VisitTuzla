import Image from 'next/image'
import MapImage from '../assets/Map.png'
const LocationsMap = () => {
  return (
    <div className="ml-0 mt-0 h-screen overflow-hidden rounded-none object-cover sm:mt-5 md:ml-3 md:max-h-[900px] md:max-w-[680px] md:rounded-[20px] lg:ml-4 xl:ml-0 xl:mt-0">
      <Image
        src={MapImage}
        width={undefined}
        height={undefined}
        alt="Image of map"
        className="h-full w-full object-cover"
      />
    </div>
  )
}

export default LocationsMap
