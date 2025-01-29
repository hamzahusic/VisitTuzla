'use client'
import React, { useState } from 'react'
import Header from '../../components/Header'
import HeroSection from '../../components/HeroSection'
import CurrencyConverter from '../../components/CurrencyConverter'
import InformationCardsSection from '../../components/InformationCardsSection'
//import Dropdown from '../../components/Dropdown'
import ModalContent from '../../components/ModalContent'
import EmergencyNumbers from '../../components/EmergencyNumbers'
import Link from 'next/link'

const GetAroundPage: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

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

  const handleSpeakerClick = () => {}

  return (
    <div className="bg-white-100 min-h-screen p-4 py-0">
      <Header toggleDropdown={toggleDropdown} isDropdownOpen={isDropdownOpen} />
      <HeroSection />
      {/*izmjenjeno odavdje*/}
      <main className="mt-8 flex justify-between gap-4">
        <section className="w-1/6 rounded-lg bg-white p-4">
          <CurrencyConverter />
        </section>
        <section className="flex w-3/5 justify-center">
          <div className="w-full">
            <InformationCardsSection handleCardClick={handleCardClick} />
          </div>
        </section>
        <section className="w-1/6 rounded-lg bg-white p-4">
          <EmergencyNumbers />
        </section>
      </main>
      {/*kraj izmjena*/}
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
