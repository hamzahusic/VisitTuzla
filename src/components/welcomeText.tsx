'use client';
const CenteredText = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {/* First text block */}
      <div className="flex justify-center w-full">
        <h1 className="text-white text-4xl sm:text-3xl md:text-5xl lg:text-7xl font-bold text-center md:px-36 py-2 px-16">
          The best place to learn and find out about Tuzla
        </h1>
      </div>
      {/* Second text block */}
      <div className="flex justify-center w-full">
        <h1 className="text-white text-base sm:text-1xl md:text-base lg:text-base text-center px-24 hidden sm:block">
          Explore the heart of Tuzla, a city rich in history, culture, and natural beauty. Visit Tuzla is here to make your visit unforgettable by guiding you to the best attractions and helping you navigate with ease using interactive maps. With VisitTuzla, exploring Tuzla has never been easier. Dive in and start discovering the magic of our city!
        </h1>
      </div>
    </div>

    
  );
};

export default CenteredText;