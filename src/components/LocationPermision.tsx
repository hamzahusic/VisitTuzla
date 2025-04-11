import { useState, useEffect } from 'react'
import ModalContainer from './ModalContainer'
import Image from 'next/image'
import { useLocationContext } from './LocationContext'

const LocationPermission = () => {
  const [modal, setModal] = useState<boolean>(false)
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
    refresh()
  }

  return (
    <>
      <ModalContainer closeModal={handleCloseModal} modalState={modal}>
        <div className="mb-2 flex w-full max-w-[671px] flex-col items-center justify-center gap-5 dark:bg-slate-700">
          <Image
            src={'/exclamation-mark.svg'}
            width={150}
            height={150}
            loading="lazy"
            alt="Exclamation mark icon"
          />
          <p className="text-xl">
            Location permission is needed{' '}
            <span className="font-semibold">for get directions option</span>
          </p>
          <button
            className="mb-2 rounded-[20px] bg-[#118FF0] px-[77px] py-3 text-[17px] text-white"
            onClick={handleLocationPermission}
          >
            Give location permission
          </button>
          <p className="text-center text-sm font-semibold italic text-gray-900 dark:text-white/50">
            *NOTE : If your browser automatically blocks location permission,
            you need to delete it from the blocked list in settings*
          </p>
        </div>
      </ModalContainer>
    </>
  )
}

export default LocationPermission
