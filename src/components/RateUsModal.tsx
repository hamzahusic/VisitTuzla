'use client'

import { useEstablishmentContext } from './EstablishmentsContext'
import React, { useState } from 'react'
import { useSession } from 'next-auth/react'
import { createClient } from '@/utils/supabase/client'

const RateUsModal = () => {
  const { rateModalOpen, setRateModalOpen, setHasRated } = useEstablishmentContext()
  const { data: session } = useSession()
  const [hoverRating, setHoverRating] = useState(0)
  const [loading, setLoading] = useState(false)

  if (!rateModalOpen) return null

  const handleRating = async (rating: number) => {
    if (!session?.user?.id) return
    setLoading(true)
    try {
      const supabase = createClient()
      await supabase.from('ratings').insert({
        user_id: session.user.id,
        rating,
      })
      setHasRated(true)
      setRateModalOpen(false)
    } catch (err) {
      console.error(err)
      alert('Failed to submit rating.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-sm rounded-lg bg-white p-6 dark:bg-slate-800">
        <button
          className="absolute right-4 top-4 hover:opacity-80"
          onClick={() => setRateModalOpen(false)}
        >
          ✕
        </button>
        <h2 className="mb-4 text-lg font-bold">Rate Us</h2>
        <p className="mb-4">Please rate your experience:</p>
        <div className="flex justify-between text-5xl">
          {[1, 2, 3, 4, 5].map(num => (
            <button
              key={num}
              onClick={() => handleRating(num)}
              onMouseEnter={() => setHoverRating(num)}
              onMouseLeave={() => setHoverRating(0)}
              disabled={loading}
              className="transition-colors duration-150"
            >
              <span className={num <= hoverRating ? 'text-yellow-400' : 'text-gray-300'}>
                ★
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RateUsModal
