'use client'
import type React from 'react'
import { useState } from 'react'
import Header from '../../components/Header'
import HeroSection from '../../components/HeroSection'
import CurrencyConverter from '../../components/CurrencyConverter'
import InformationCardsSection from '../../components/InformationCardsSection'
import ModalContent from '../../components/ModalContent'
import EmergencyNumbers from '../../components/EmergencyNumbers'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const GetAroundPage: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  // Removed unused activeMobileSection state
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


  const cardKeys: Record<string, string> = {
    "Getting directions": "gettingDirections",
    "Basic interaction": "basicInteraction",
    "Food and drinks": "foodAndDrinks",
  }

  const { t } = useTranslation()

  const getPhrasesForCard = (card: string | null) => {
    switch (card) {
      case 'Getting directions':
        return [
          {
            phrase: t('phrases.Where is supermarket?'),
            translation: 'Gdje je supermarket?',
            audio: '/supermarket.mp3',
          },
          {
            phrase: t('phrases.Can you help me?'),
            translation: 'Možete li mi pomoći?',
            audio: '/can_you_help_me.mp3',
          },
          {
            phrase: t('phrases.Is there a good restaurant around here?'),
            translation: 'Gdje ovdje ima dobar restoran?',
            audio: '/dobar_restoran.mp3',
          },
          {
            phrase:  t('phrases.Cross the bridge'),
            translation: 'Pređite most',
            audio: '/predjite_most.mp3',
          },
          {
            phrase: t('phrases.Simply get out at the last stop'),
            translation: 'Vozite se jednostavno do zadnje stanice',
            audio: '/stanice.mp3',
          },
          {
            phrase:  t('phrases.Where is the museum?'),
            translation: 'Gdje je muzej?',
            audio: '/muzej.mp3',
          },
          {
            phrase:  t('phrases.Where is the old city?'),
            translation: 'Gdje je stari grad?',
            audio: '/stari_grad.mp3',
          },
        ]
      case 'Basic interaction':
        return [
          { 
            phrase:  t('phrases.Hello'),
            translation: 'Zdravo', 
            audio: '/zdravo.mp3' 
          },
          {
            phrase:  t('phrases.Can one reserve room here?'),
            translation: 'Može li se ovdje rezervisati hotelska soba?',
            audio: '/hotelska_soba.mp3',
          },
          {
            phrase: t('phrases.Excuse me'),
            translation: 'Izvinite',
            audio: '/izvinite.mp3',
          },
          {
            phrase:  t('phrases.Good afternoon'),
            translation: 'Dobro dan',
            audio: '/dan.mp3',
          },
          {
            phrase: t('phrases.Good morning'),
            translation: 'Dobro jutro',
            audio: '/jutro.mp3',
          },
          {
            phrase: t('phrases.Thank you very much'),
            translation: 'Mnogo hvala',
            audio: '/mnogo_hvala.mp3',
          },
          { 
            phrase:  t('phrases.Please'), 
            translation: 'Molim', 
            audio: '/molim.mp3' 
          },
          {
            phrase: t('phrases.Goodbye'),
            translation: 'Doviđenja',
            audio: '/dovidjenja.mp3',
          },
        ]
      case 'Food and drinks':
        return [
          {
            phrase:  t('phrases.Is there a good restaurant around here? (food)'),
            translation: 'Gdje ovdje ima dobar restoran?',
            audio: '/dobar_restoran.mp3',
          },
          {
            phrase:  t('phrases.Where is supermarket? (food)'),
            translation: 'Gdje je supermarket?',
            audio: '/supermarket.mp3',
          },
        ]
      default:
        return []
    }
  }

  return (
    <div className="bg-white-100 min-h-screen p-4 py-0 dark:bg-[#213343] dark:text-white">
      <Header toggleDropdown={toggleDropdown} isDropdownOpen={isDropdownOpen} />
      <HeroSection />

      <div className="mt-4 flex justify-center gap-2 md:hidden">
        <button
          className="rounded-lg bg-gray-200 px-4 py-2 dark:bg-[#384856]"
          onClick={() => setMobileOverlay('converter')}
        >
         {t('currencyConverter.title')}
        </button>
        <button
          className="rounded-lg bg-gray-200 px-4 py-2 dark:bg-[#384856]"
          onClick={() => setMobileOverlay('emergency')}
        >
          {t('emergencyNumbers.title')}
        </button>
      </div>

{/* 
    
    This coused currency converter and emergency numbers to double show up 
    on mobile, by commenting this div just modal show up is left.
    

      {/* Fixed: Use mobileOverlay instead of activeMobileSection 
      <div className="mt-4 dark:bg-[#1e293b] md:hidden">
        {mobileOverlay === 'converter' && (
          <div className="rounded-lg bg-white p-4">
            <CurrencyConverter />
          </div>
        )}
        {mobileOverlay === 'emergency' && (
          <div className="rounded-lg bg-white p-4 dark:bg-[#1e293b]">
            <EmergencyNumbers />
          </div>
        )}
      </div>
*/}

      <main className="mt-8 flex flex-col items-center dark:bg-[#213343] md:flex-row md:justify-between md:gap-4">
        <section className="hidden rounded-lg bg-white p-4 dark:bg-[#213343] dark:text-white md:block md:w-1/6">
          <CurrencyConverter />
        </section>
        <section className="flex w-full justify-center md:w-3/5">
          <div className="w-full">
            <InformationCardsSection handleCardClick={handleCardClick} />
          </div>
        </section>

        <section className="hidden rounded-lg bg-white p-4 dark:border-gray-600 dark:bg-[#213343] dark:text-white md:block md:w-1/6">
          <EmergencyNumbers />
        </section>
      </main>

      {mobileOverlay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 md:hidden"
          onClick={() => setMobileOverlay(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-11/12 max-w-sm rounded-lg bg-white p-4 shadow-lg dark:bg-[#213343]"
            onClick={(e) => e.stopPropagation()}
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


      {isModalOpen && selectedCard && (
        <ModalContent
          selectedCard={cardKeys[selectedCard] ?? null}
          closeModal={closeModal}
          phrases={getPhrasesForCard(selectedCard)}
        />
      )}
    </div>
  )
}

export default GetAroundPage
