'use client'

import StartIconFill from '@/assets/icons/star-fill.png'
import StartIconOutline from '@/assets/icons/star-outline.png'
import Image from 'next/image'
import { useState } from 'react'

const Review = () => {
  const [review, setReview] = useState<number>(0)
  const stars = Array.from({ length: 5 }, (v, i) => i + 1)

  const handleReview = (value: number) => {
    setReview(value)
  }

  return (
    <div className="flex gap-1">
      {stars.map((star_value) => (
        <Image
          src={review >= star_value ? StartIconFill : StartIconOutline}
          height={22}
          width={22}
          alt="Star icon outline"
          className="cursor-pointer"
          onClick={() => handleReview(star_value)}
        />
      ))}
    </div>
  )
}

export default Review
