'use client'
import React, { useState } from 'react'
import Header from '../../components/Header'
import HeroSection from '../../components/HeroSection'
import CurrencyConverter from '../../components/CurrencyConverter'
import InformationCardsSection from '../../components/InformationCardsSection'
import ModalContent from '../../components/ModalContent'
import EmergencyNumbers from '../../components/EmergencyNumbers'
import { motion } from 'framer-motion'

const GetAroundPage: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(
    null
  )
  const [mobileOverlay, setMobileOverlay] = useState<
    'converter' | 'emergency' | null
  >(null)

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  const handleCardClick = (card: string) => {
    setSelectedCard(card)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedCard(null)
  }

  const handleSpeakerClick = () => {
    //komentar
  }

  return (
    <div className="bg-white-100 min-h-screen p-4 py-0">
      <Header toggleDropdown={toggleDropdown} isDropdownOpen={isDropdownOpen} />
      <HeroSection />

      {/* Toggle Buttons for Mobile */}
      <div className="mt-4 flex justify-center gap-2 md:hidden">
        <button
          className="rounded-lg bg-gray-200 px-4 py-2"
          onClick={() => setMobileOverlay('converter')}
        >
          Currency Converter
        </button>
        <button
          className="rounded-lg bg-gray-200 px-4 py-2"
          onClick={() => setMobileOverlay('emergency')}
        >
          Emergency Numbers
        </button>
      </div>

      {/* Render selected section below buttons on mobile */}
      <div className="mt-4 md:hidden">
        {activeMobileSection === 'converter' && (
          <div className="rounded-lg bg-white p-4">
            <CurrencyConverter />
          </div>
        )}
        {activeMobileSection === 'emergency' && (
          <div className="rounded-lg bg-white p-4">
            <EmergencyNumbers />
          </div>
        )}
      </div>

      <main className="mt-8 flex flex-col items-center md:flex-row md:justify-between md:gap-4">
        {/* Currency Converter (Hidden on Mobile) */}
        <section className="hidden rounded-lg bg-white p-4 md:block md:w-1/6">
          <CurrencyConverter />
        </section>

        {/* Center Content (Full width on mobile) */}
        <section className="flex w-full justify-center md:w-3/5">
          <div className="w-full">
            <InformationCardsSection handleCardClick={handleCardClick} />
          </div>
        </section>

        {/* Emergency Numbers (Hidden on Mobile) */}
        <section className="hidden rounded-lg bg-white p-4 md:block md:w-1/6">
          <EmergencyNumbers />
        </section>
      </main>

      {mobileOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 md:hidden">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-11/12 max-w-sm rounded-lg bg-white p-4 shadow-lg"
          >
            <button
              className="absolute right-2 top-2 text-gray-600"
              onClick={() => setMobileOverlay(null)}
            >
              ✖
            </button>
            {mobileOverlay === 'converter' && <CurrencyConverter />}
            {mobileOverlay === 'emergency' && <EmergencyNumbers />}
          </motion.div>
        </div>
      )}

      {isModalOpen && (
        <ModalContent
          selectedCard={selectedCard}
          closeModal={closeModal}
          handleSpeakerClick={handleSpeakerClick}
        />
      )}
    </div>
  )
}

export default GetAroundPage
