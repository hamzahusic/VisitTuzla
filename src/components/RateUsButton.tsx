'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import RateUsModal from './RateUsModal'

export default function RateUsButton() {
  const { data: session } = useSession()
  const [modalOpen, setModalOpen] = useState(false)

  if (!session?.user?.id) return null

  return (
    <>
        <button
          className="rounded text-black dark:text-white cursor-pointer font-semibold
              hover:text-blue-600 dark:hover:text-blue-400"
          onClick={() => setModalOpen(true)}
        >
          Rate Us
        </button>

      {modalOpen && <RateUsModal 
        closeModal={() => setModalOpen(false)}
        modalState={modalOpen} 
      />}
    </>
  )
}
