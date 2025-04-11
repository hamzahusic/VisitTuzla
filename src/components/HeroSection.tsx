import React from 'react'

const HeroSection = () => {
  return (
    <section
      className="relative rounded-b-3xl rounded-t-3xl bg-cover bg-[center_top_44%] py-28 text-center text-white md:py-32"
      style={{
        backgroundImage: "url('GA_mesa.png')",
      }}
    >
      <h2 className="hidden text-6xl font-extrabold lg:block">
        NAVIGATE TUZLA LIKE A LOCAL
      </h2>
      <p className="mt-6 hidden text-2xl lg:block">
        Essential tips and phrases to help you navigate Tuzla with ease.
      </p>
    </section>
  )
}

export default HeroSection
