'use client'
const CenteredText = () => {
  return (
    <div className="relative top-[50px] flex flex-col items-center justify-center">
      {/* First text block */}
      <div className="flex w-full justify-center">
        <h1 className="px-10 py-2 text-center text-5xl font-bold text-white sm:text-3xl md:px-36 md:text-5xl lg:text-7xl">
          The best place to learn and find out about Tuzla
        </h1>
      </div>
      {/* Second text block */}
      <div className="flex w-full justify-center">
        <h1 className="sm:text-1xl mt-5 px-5 text-center text-base text-white sm:mt-0 sm:px-24 md:text-base lg:text-base">
          Explore the heart of Tuzla, a city rich in history, culture, and
          natural beauty. Visit Tuzla is here to make your visit unforgettable
          by guiding you to the best attractions and helping you navigate with
          ease using interactive maps. With VisitTuzla, exploring Tuzla has
          never been easier. Dive in and start discovering the magic of our
          city!
        </h1>
      </div>
    </div>
  )
}

export default CenteredText
