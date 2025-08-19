import React from 'react'
import PhraseCard from './PhraseCard'

interface ModalContentProps {
  selectedCard: string | null
  closeModal: () => void
  handleSpeakerClick: (id: string) => void
}

interface Phrase {
  phrase: string
  translation: string
  audio: string
}

interface ModalContentProps {
  selectedCard: string | null
  closeModal: () => void
  handleSpeakerClick: (id: string) => void
  phrases: Phrase[]
}

const ModalContent: React.FC<ModalContentProps> = ({
  selectedCard,
  closeModal,
  handleSpeakerClick,
  phrases,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
      <div className="w-3/4 max-w-xl rounded-2xl bg-white p-8 dark:bg-[#213343] ">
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
