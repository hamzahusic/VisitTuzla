'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'
import StartIconFill from '@/assets/icons/star-fill.png'
import StartIconOutline from '@/assets/icons/star-outline.png'
import { type Establishment } from '@/types/types'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface ReviewProps {
  post?: Establishment
}

export default function Review({ post }: ReviewProps) {
  const [review, setReview] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [showSaved, setShowSaved] = useState<boolean>(false)
  const stars = Array.from({ length: 5 }, (_, i) => i + 1)

  const { data: session } = useSession()

  const getReview = async () => {
    if (!post?.id || !session?.user?.id) return

    setIsLoading(true)

    try {
      const supabase = createClient()

      const { data, error } = await supabase
        .from('establishment_resources')
        .select('content')
        .eq('location_id', post.id)
        .eq('user_id', session.user.id)
        .eq('type', 'rating')

      if (error) {
        console.error('Error fetching review:', error.message)
        return
      }

      setReview(data[0]?.content ? Number(data[0]?.content) : 0)
    } catch (error) {
      console.error('Error getting user review:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void getReview()
  }, [post?.id, session?.user?.id])

  const handleReview = async (value: number) => {
    if (!post?.id || !session?.user?.id) return

    setIsLoading(true)
    try {
      const supabase = createClient()

      if (review === 0) {
        const { error } = await supabase
          .from('establishment_resources')
          .insert({
            type: 'rating',
            content: String(value),
            user_id: session.user.id,
            location_id: post.id,
          })

        if (error) throw new Error(`Failed to save review: ${error.message}`)
      } else {
        const { error } = await supabase
          .from('establishment_resources')
          .update({
            content: String(value),
          })
          .eq('location_id', post.id)
          .eq('user_id', session.user.id)
          .eq('type', 'rating')

        if (error) throw new Error(`Failed to update review: ${error.message}`)
      }

      setReview(value)
      setShowSaved(true)
      setTimeout(() => setShowSaved(false), 2000)
    } catch (error) {
      console.error('Error setting review:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const { t } = useTranslation() 

  return (
    <div className="relative flex flex-col items-start">
      <div className="flex gap-1" aria-label={`Rating: ${review} out of 5 stars`}>
        {stars.map((starValue) => (
          <button
            key={starValue}
            onClick={() => !isLoading && handleReview(starValue)}
            disabled={isLoading}
            className="focus:ring-primary rounded border-0 bg-transparent p-0 focus:outline-none focus:ring-2"
            aria-label={`Rate ${starValue} star${starValue !== 1 ? 's' : ''}`}
          >
            <Image
              src={review >= starValue ? StartIconFill : StartIconOutline}
              height={22}
              width={22}
              alt={`Star icon ${review >= starValue ? 'filled' : 'outline'}`}
              className={`cursor-pointer ${isLoading ? 'opacity-50' : ''}`}
            />
          </button>
        ))}
      </div>
      <AnimatePresence>
          {showSaved && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-[28px] text-sm font-medium text-green-600 dark:text-green-400"
            >
              ✓ {t('review.saved')}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  )
}
