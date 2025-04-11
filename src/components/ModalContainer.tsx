import Image from 'next/image'
import { type ReactNode } from 'react'

interface ModalContainerProps {
  children: ReactNode
  closeModal: () => void
  modalState: boolean
}

const ModalContainer = ({
  children,
  modalState,
  closeModal,
}: ModalContainerProps) => {
  return (
    <div
      className={`inset-0 z-[9999] flex items-center justify-center bg-gray-900 bg-opacity-50 ${modalState ? 'fixed' : 'hidden'}`}
    >
      <div className="w-fit rounded-2xl bg-white p-5 dark:bg-slate-700">
        <div className="flex w-full items-end justify-end">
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
