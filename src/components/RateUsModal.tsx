'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useSession } from 'next-auth/react'
import ModalContainer from './ModalContainer'
import { useTranslation } from 'react-i18next'

interface RateUsModalProps {
  closeModal: () => void
  modalState: boolean
}

interface RatingRecord {
  id: number
  user_id: string
  rating: number
  comment: string | null
  created_at: string
}

export default function RateUsModal({ closeModal, modalState }: RateUsModalProps) {
  const { data: session } = useSession()

  const [loading, setLoading] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [fetchedRating, setFetchedRating] = useState(false)
  const { t } = useTranslation()

  // Fetch user rating
  useEffect(() => {
    const fetchRating = async () => {
      if (!session?.user?.id) return

      try {
        const supabase = createClient()
        const result = await supabase
          .from('ratings')
          .select('*')
          .eq('user_id', session.user.id)
          .maybeSingle()

        const record = result.data as RatingRecord | null

        if (record) {
          setRating(record.rating)
          setComment(record.comment ?? '')
        }
      } catch (err) {
        console.error('Failed to fetch rating:', err)
      } finally {
        setFetchedRating(true)
      }
    }

    void fetchRating()
  }, [session])

  // Save rating
  const handleSave = async () => {
    if (!session?.user?.id || rating === 0) return

    setLoading(true)

    try {
      const supabase = createClient()

      const result = await supabase
        .from('ratings')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle()

      const existing = result.data as RatingRecord | null
      
      if (existing) {
        await supabase
          .from('ratings')
          .update({
            rating,
            comment: comment.trim() || null
          })
          .eq('user_id', session.user.id)
      } else {
        await supabase.from('ratings').insert({
          user_id: session.user.id,
          rating,
          comment: comment.trim() || null
        })
      }

      closeModal()
    } catch (err) {
      console.error(err)
      alert(t('rateUs.submitError'))
    } finally {
      setLoading(false)
    }
  }
  


  return (
    <ModalContainer
      modalState={modalState}
      closeModal={closeModal}
      modalTitle={t('rateUs.title')}
      modalIcon="star.png"
    >
      {/* Stars */}
      <div className="flex justify-between text-5xl mt-4 mb-4">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => setRating(num)}
            disabled={loading}
          >
            <span className={num <= rating ? 'text-yellow-400' : 'text-gray-300'}>
              ★
            </span>
          </button>
        ))}
      </div>

      {/* Comment */}
      <textarea
        className="w-full mb-4 mt-2 p-2 rounded-md border border-gray-300 dark:bg-slate-700 dark:text-white"
        placeholder={t('rateUs.commentPlaceholder')}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        disabled={loading}
      />

      {/* Save */}
      <button
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        onClick={handleSave}
        disabled={!fetchedRating || loading || rating === 0}
      >
        {loading ? t('rateUs.saving') : t('rateUs.save')}
      </button>
    </ModalContainer>
  )
}
