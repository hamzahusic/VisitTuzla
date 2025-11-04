import React, { useEffect } from 'react'
import PhraseCard, { stopCurrentAudio } from './PhraseCard'
import { useTranslation } from 'react-i18next'

interface Phrase {
  phrase: string
  translation: string
  audio: string
}

interface ModalContentProps {
  selectedCard: string | null
  closeModal: () => void
  phrases: Phrase[]
}

const ModalContent: React.FC<ModalContentProps> = ({
  selectedCard,
  closeModal,
  phrases,
}) => {
  useEffect(() => {
    return () => {
      stopCurrentAudio()
    }
  }, [])

  const { t } = useTranslation()
  

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50"
      onClick={closeModal}
    >
      <div
        className="w-3/4 max-w-xl rounded-2xl bg-white p-8 dark:bg-[#213343]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-center text-3xl font-bold">{selectedCard ? t(`cards.${selectedCard}.title`) : ''}</h2>
        <div className="max-h-96 space-y-4 overflow-y-auto">
          {phrases.map((phrase, index) => (
            <PhraseCard
              key={index}
              phrase={phrase.phrase}
              translation={phrase.translation}
              audio={phrase.audio}
            />
          ))}
        </div>
        <button
          onClick={closeModal}
          className="mt-4 w-full rounded-md bg-black py-2 text-white"
        >
            {t('close')}
        </button>
      </div>
    </div>
  )
}

export default ModalContent
