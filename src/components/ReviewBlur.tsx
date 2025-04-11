import BlueReviewImage from '@/assets/blur-review.png'
import Image from 'next/image'
import Link from 'next/link'

const ReviewBlur = () => {
  return (
    <div className="relative flex w-fit items-center justify-center">
      <Image
        src={BlueReviewImage}
        objectFit="cover"
        alt="Blur review skeleton"
        width={250}
        height={30}
      />
      <p className="absolute text-center text-sm">
        Want to leave a review?{' '}
        <Link href={'/login'} className="font-bold">
          Log in
        </Link>
      </p>
    </div>
  )
}

export default ReviewBlur
