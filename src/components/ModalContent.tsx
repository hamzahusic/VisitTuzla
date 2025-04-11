import React from 'react'
import PhraseCard from './PhraseCard'

interface ModalContentProps {
  selectedCard: string | null
  closeModal: () => void
  handleSpeakerClick: (id: string) => void
}

const ModalContent: React.FC<ModalContentProps> = ({
  selectedCard,
  closeModal,
  handleSpeakerClick,
}) => {
  const phrases = [
    { phrase: 'Hello', translation: 'Zdravo', audio: '/zdravo.mp3' },
    {
      phrase: 'Goodbye',
      translation: 'Doviđenja',
      audio: '/dovidjenja.mp3',
    },
    { phrase: 'Please', translation: 'Molim', audio: '/molim.mp3' },
    {
      phrase: 'Thank you very much',
      translation: 'Mnogo hvala',
      audio: '/mnogo_hvala.mp3',
    },
    {
      phrase: 'Good morning',
      translation: 'Dobro jutro',
      audio: '/jutro.mp3',
    },
    {
      phrase: 'Good afternoon',
      translation: 'Dobro dan',
      audio: '/dan.mp3',
    },
    {
      phrase: 'Excuse me',
      translation: 'Izvinite',
      audio: '/izvinite.mp3',
    },
    {
      phrase: 'Can you help me?',
      translation: 'Možete li mi pomoći?',
      audio: '/can_you_help_me.mp3',
    },
    {
      phrase: 'Is there a good restaurant around here?',
      translation: 'Gdje ovdje ima dobar restoran?',
      audio: '/dobar_restoran.mp3',
    },
    {
      phrase: 'Cross the bridge',
      translation: 'Pređite most',
      audio: '/predjite_most.mp3',
    },
    {
      phrase: 'Simply get out at the last stop',
      translation: 'Vozite se jednostavno do zadnje stanice',
      audio: '/stanice.mp3',
    },
    {
      phrase: 'Where is supermarket?',
      translation: 'Gdje je supermarket?',
      audio: '/supermarket.mp3',
    },
    {
      phrase: 'Can one reserve room here?',
      translation: 'Može li se ovdje rezervisati hotelska soba?',
      audio: '/hotelska_soba.mp3',
    },
    {
      phrase: 'Where is the museum?',
      translation: 'Gdje je muzej?',
      audio: '/muzej.mp3',
    },
    {
      phrase: 'Where is the old city?',
      translation: 'Gdje je stari grad?',
      audio: '/stari_grad.mp3',
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
      <div className="w-3/4 max-w-xl rounded-2xl bg-white p-8 dark:bg-slate-700">
        <h2 className="mb-4 text-center text-3xl font-bold">{selectedCard}</h2>
        <div className="max-h-96 space-y-4 overflow-y-auto">
          {phrases.map((phrase, index) => (
            <PhraseCard
              key={index}
              phrase={phrase.phrase}
              translation={phrase.translation}
              audio={phrase.audio}
              onSpeakerClick={handleSpeakerClick}
            />
          ))}
        </div>
        <button
          onClick={closeModal}
          className="mt-4 w-full rounded-md bg-black py-2 text-white"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ModalContent
