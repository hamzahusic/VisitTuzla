import React from 'react'

const PhraseCard = ({ phrase, translation, audio, onSpeakerClick }) => {
  const handleSpeakerClick = () => {
    if (audio) {
      const audioInstance = new Audio(audio)
      audioInstance.play()
    }
    onSpeakerClick(phrase)
  }

  return (
    <div className="flex items-center rounded-md bg-gray-200 p-2">
      <p className="flex-1">{`${phrase} - ${translation}`}</p>
      <button onClick={handleSpeakerClick} className="ml-4">
        <img src="/speaker.png" alt="Speaker Icon" className="h-8 w-8" />
      </button>
    </div>
  )
}

export default PhraseCard
