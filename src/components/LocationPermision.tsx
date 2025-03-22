import { useState, useEffect } from 'react'
import ModalContainer from './ModalContainer'
import Image from 'next/image'
import { useGeoLocation } from '@/utils/useGeolocations'

const LocationPermission = () => {
  const [modal, setModal] = useState<boolean>(false)
  const { location, error, refresh } = useGeoLocation()

  useEffect(() => {
    if (error?.includes('permission')) {
      setModal(true)
    }
  }, [error])

  console.log(location)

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
        <div className="mb-8 flex w-full max-w-[671px] flex-col items-center justify-center gap-5">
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
            className="rounded-[20px] bg-[#118FF0] px-[77px] py-3 text-[17px] text-white"
            onClick={handleLocationPermission}
          >
            Give location permission
          </button>
        </div>
      </ModalContainer>
    </>
  )
}

export default LocationPermission
