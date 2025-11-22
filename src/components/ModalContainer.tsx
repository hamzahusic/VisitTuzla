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
  modalIcon,
}: ModalContainerProps) => {
  return (
    <div
      className={`inset-0 z-[9999] flex items-center justify-center bg-gray-900 bg-opacity-50 px-[10px] ${modalState ? 'fixed' : 'hidden'}`}
      onClick={closeModal}
    >
      <div
        className="w-fit rounded-2xl bg-white p-5 dark:bg-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex w-full items-center justify-between">
          <div className="flex gap-[5px]">
            {modalIcon ? (
              <img
                src={modalIcon}
                alt="Modal icon"
                className="max-h-[20px] max-w-[20px] object-cover dark:invert"
              />
            ) : (
              ''
            )}
            <p>{modalTitle ? modalTitle : ''}</p>
          </div>
          <button onClick={closeModal} className="rounded-md p-2">
            <Image
              src={'/Close.svg'}
              width={20}
              height={20}
              loading="lazy"
              alt="Close icon"
              className="dark:invert"
            />
          </button>
        </div>
        <div className="max-h-fit">{children}</div>
      </div>
    </div>
  )
}

export default ModalContainer
