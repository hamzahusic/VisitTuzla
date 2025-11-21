'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useSession } from 'next-auth/react'
import CommentBlur from './CommentBlur'

interface RateUsModalProps {
  closeModal: () => void
}

interface Rating {
  id: number
  user_id: string | null
  rating: number
  comment: string | null
  created_at: string
}


export default function RateUsModal({ closeModal }: RateUsModalProps) {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [fetchedRating, setFetchedRating] = useState(false) 

  useEffect(() => {
    const fetchRating = async () => {
      if (!session?.user?.id) {
        const guestRated = localStorage.getItem('guestRated')
        if (guestRated === 'true') {
          const guestRating = localStorage.getItem('guestRating')
          const guestComment = localStorage.getItem('guestComment')
          setRating(guestRating ? parseInt(guestRating) : 0)
          setComment(guestComment ?? '')
        } else {
          setRating(0)
          setComment('')
        }
        setFetchedRating(true)
        return
      }

      try {
        const supabase = createClient()
        const  result = await supabase
          .from('ratings')
          .select('*')
          .eq('user_id', session.user.id)
          .maybeSingle()

        const ratingData = result.data as Rating | null


        if (ratingData) {
          setRating(ratingData.rating)
          setComment(ratingData.comment ?? '')
        } else {
          setRating(0)
          setComment('')
        }
      } catch (err) {
        console.error('Failed to fetch rating:', err)
      } finally {
        setFetchedRating(true)
      }
    }

    void fetchRating()
  }, [session])

  const handleSave = async () => {
    if (rating === 0) return 
    setLoading(true)

    try {
      if (!session?.user?.id) {
        // Guest user
        localStorage.setItem('guestRated', 'true')
        localStorage.setItem('guestRating', rating.toString())
        localStorage.setItem('guestComment', comment)
      } else {
        // Logged-in user 
        const supabase = createClient()
        const existingResult = await supabase
          .from('ratings')
          .select('*')
          .eq('user_id', session.user.id)
          .maybeSingle()
        
        const existing = existingResult.data as Rating | null

        if (existing) {
          await supabase.from('ratings').update({
            rating,
            comment: comment?.trim() || null
          }).eq('user_id', session.user.id)
        } else {
          await supabase.from('ratings').insert({
            user_id: session.user.id,
            rating,
            comment: comment?.trim() || null
          })
        }
      }

      closeModal()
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
          onClick={closeModal}
        >
          ✕
        </button>

        <h2 className="mb-4 text-lg font-bold">Rate Us</h2>

        <div className="flex justify-between text-5xl mt-4">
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

       {session?.user?.id ? (
        <textarea
          className="w-full mb-4 mt-4 p-2 rounded-md border border-gray-300 dark:bg-slate-700 dark:text-white"
          placeholder="Leave a comment (optional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={loading}
        />
      ) : (
        <div className="mt-4 mb-4">
          <CommentBlur />
        </div>
      )}

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          onClick={handleSave}
          disabled={!fetchedRating || loading || rating === 0} // dugme vidljivo tek kada se učita rating
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  )
}
