import { useState, useEffect } from 'react'
import ModalContainer from './ModalContainer'
import Image from 'next/image'
import { useLocationContext } from './LocationContext'

const LocationPermission = () => {
  const [modal, setModal] = useState<boolean>(false)
  const [attemptedPermission, setAttemptedPermission] = useState<boolean>(false)
  const { error, refresh } = useLocationContext()

  useEffect(() => {
    console.log(error)
    if (error?.includes('permission')) {
      setModal(true)
    }
  }, [error])

  const handleCloseModal = () => {
    setModal(false)
  }

  const handleLocationPermission = () => {
    setModal(false)
    setAttemptedPermission(true)
    refresh()
  }

  return (
    <>
      <ModalContainer closeModal={handleCloseModal} modalState={modal}>
        <div className="mb-2 flex w-full max-w-[671px] flex-col items-center justify-center gap-5 dark:bg-transparent">
          {!attemptedPermission ? (
            <>
              <Image
                src={'/exclamation-mark.svg'}
                width={150}
                height={150}
                loading="lazy"
                alt="Exclamation mark icon"
              />
              <p className="text-center text-xl">
                Location permission is needed for get directions option
              </p>
              <button
                className="mb-2 rounded-[20px] bg-[#118FF0] px-[77px] py-3 text-[17px] text-white"
                onClick={handleLocationPermission}
              >
                Give location permission
              </button>
            </>
          ) : (
            <>
              <Image
                src={'/exclamation-mark.svg'}
                width={150}
                height={150}
                loading="lazy"
                alt="Exclamation mark icon"
              />
              <p className="text-center text-xl font-semibold text-gray-900 dark:text-white">
                Your browser is blocking location permission
              </p>
              <p className="text-center text-sm font-semibold italic text-gray-900 dark:text-white/50">
                Please enable location permission from your browser settings
                (usually in the address bar) and refresh the page to use the get
                directions feature.
              </p>
              <button
                className="mb-2 rounded-[20px] bg-[#118FF0] px-[77px] py-3 text-[17px] text-white"
                onClick={handleCloseModal}
              >
                OK, Got it
              </button>
            </>
          )}
        </div>
      </ModalContainer>
    </>
  )
}

export default LocationPermission
