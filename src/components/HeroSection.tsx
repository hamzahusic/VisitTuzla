import React from 'react'

const HeroSection = () => {
  return (
    <section
      className="relative rounded-b-3xl rounded-t-3xl bg-cover bg-center py-32 text-center text-white"
      style={{
        backgroundImage: "url('GA_mesa.png')",
      }}
    >
      <h2 className="text-6xl font-extrabold">NAVIGATE TUZLA LIKE A LOCAL</h2>
      <p className="mt-6 text-2xl">
        Essential tips and phrases to help you navigate Tuzla with ease.
      </p>
    </section>
  )
}

export default HeroSection
