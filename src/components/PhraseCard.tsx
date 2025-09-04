import React from 'react'

interface PhraseCardProps {
  phrase: string
  translation: string
  audio: string
  onSpeakerClick: (phrase: string) => void
}

let currentAudio: HTMLAudioElement | null = null

const PhraseCard: React.FC<PhraseCardProps> = ({
  phrase,
  translation,
  audio,
  onSpeakerClick,
}) => {
  const handleSpeakerClick = () => {
    const playAudio = () => {
      if (audio) {
        if (currentAudio) {
          currentAudio.pause()
          currentAudio.currentTime = 0
          currentAudio = null
        }

        const audioInstance = new Audio(audio)
        currentAudio = audioInstance

        console.log('Playing audio:', audio)

        audioInstance.addEventListener('ended', () => {
          if (currentAudio === audioInstance) {
            currentAudio = null
          }
        })

        audioInstance.addEventListener('pause', () => {
          if (currentAudio === audioInstance) {
            currentAudio = null
          }
        })

        const playPromise = audioInstance.play()

        if (playPromise instanceof Promise) {
          playPromise
            .then(() => console.log('Audio played successfully'))
            .catch((error) => {
              console.error('Audio play failed:', error)
              if (currentAudio === audioInstance) {
                currentAudio = null
              }
            })
        } else {
          console.log('Audio played successfully')
        }
      }
    }

    playAudio()
    onSpeakerClick(phrase)
  }

  return (
    <div className="flex items-center rounded-md bg-gray-200 p-2 dark:bg-white/10">
      <p className="flex-1">{`${phrase} - ${translation}`}</p>
      <button onClick={handleSpeakerClick} className="ml-4">
        <img
          src="/speaker.png"
          alt="Speaker Icon"
          className="h-8 w-8 dark:invert"
        />
      </button>
    </div>
  )
}

export default PhraseCard
