const MapFilterMobile = () => {
  return (
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-[10px] md:hidden">
      <div className="scrollbar-hide flex items-center gap-2 overflow-y-scroll pb-2">
        <button className="rounded-[10px] bg-black p-2 text-white">
          Bakery
        </button>
        <button className="text-nowrap rounded-[10px] bg-[#E8E8E8] p-2 text-black">
          Cafe
        </button>
        <button className="text-nowrap rounded-[10px] bg-[#E8E8E8] p-2 text-black">
          Restaurant
        </button>
        <button className="text-nowrap rounded-[10px] bg-[#E8E8E8] p-2 text-black">
          Souvenirs
        </button>
        <button className="text-nowrap rounded-[10px] bg-[#E8E8E8] p-2 text-black">
          Place 3
        </button>
        <button className="text-nowrap rounded-[10px] bg-[#E8E8E8] p-2 text-black">
          Place 4
        </button>
      </div>
      <button className="relative bottom-1 self-start text-3xl font-bold">
        ...
      </button>
    </div>
  )
}

export default MapFilterMobile
