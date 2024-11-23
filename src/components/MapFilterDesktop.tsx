import Place from '@/components/Place'
import cafeIcon from '../assets/icons/cafe.png'

const MapFilterDesktop = () => {
  return (
    <div className="hidden max-w-[362px] pl-[20px] pr-[25px] md:block">
      <h2 className="mb-[18px] mt-[10px] text-lg">Places</h2>
      <div className="grid grid-cols-[146px_146px] gap-[25px]">
        <Place icon={cafeIcon} description={'Cafe'} active={false} />
        <Place icon={cafeIcon} description={'Cafe'} active={true} />
        <Place icon={cafeIcon} description={'Cafe'} active={false} />
        <Place icon={cafeIcon} description={'Cafe'} active={false} />
      </div>
      <div className="mb-[35px] mt-[13px]">
        <p className="text-lg">Average price (BAM)</p>
        <input
          type="number"
          name="price"
          placeholder="8 BAM"
          className="mt-[15px] w-full rounded-[10px] border border-black px-[10px] py-[6px]"
        />
      </div>
      <div>
        <p className="text-lg">Maximum distance</p>
        <div className="mb-[40px] flex items-center justify-between gap-5">
          <input type="range" name="distance" className="flex-1 accent-black" />
          <input
            type="number"
            name="distance_number"
            placeholder="200m"
            className="max-w-[85px] rounded-[10px] border border-black p-[6px]"
          />
        </div>
      </div>
      <button className="w-full rounded-[20px] bg-black py-[14px] text-[15px] text-white">
        Apply filters
      </button>
    </div>
  )
}

export default MapFilterDesktop
