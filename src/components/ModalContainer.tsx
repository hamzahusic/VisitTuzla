import Image from 'next/image'
import { type ReactNode } from 'react'

interface ModalContainerProps {
  children: ReactNode
  closeModal: () => void
  modalState: boolean
  modalTitle?: string
  modalIcon?: string
}

const ModalContainer = ({
  children,
  modalState,
  closeModal,
  modalTitle,
  modalIcon
}: ModalContainerProps) => {
  return (
    <div
      className={`px-[10px] inset-0 z-[9999] flex items-center justify-center bg-gray-900 bg-opacity-50 ${modalState ? 'fixed' : 'hidden'}`}
    >
      <div className="w-fit rounded-2xl bg-white p-5">
        <div className="flex w-full items-center justify-between">
          <div className='flex gap-[2px]'>
            {modalIcon ? <img src={modalIcon} alt="Modal icon" className='max-w-[20px] max-h-[20px] object-cover'/> : ""}
            <p>{modalTitle ? modalTitle : ""}</p>
          </div>
          <button onClick={closeModal} className="rounded-md p-2">
            <Image
              src={'/Close.svg'}
              width={20}
              height={20}
              loading="lazy"
              alt="Close icon"
            />
          </button>
        </div>
        <div className="max-h-fit">{children}</div>
      </div>
    </div>
  )
}

export default ModalContainer
