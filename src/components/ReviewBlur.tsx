import BlueReviewImage from '@/assets/blur-review.png'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const ReviewBlur = () => {

  const { t } = useTranslation()

  return (
    <div className="relative flex w-fit items-center justify-center">
      <Image
        src={BlueReviewImage}
        objectFit="cover"
        alt="Blur review skeleton"
        width={250}
        height={30}
        className="object-cover rounded-xl brightness-100 dark:brightness-75 transition-all duration-300"
      />
      <p className="absolute text-center text-sm">
        {t('review.loginPrompt', { defaultValue: 'Want to leave a review?' })}{' '}
        <Link href={'/login'} className="font-bold">
          {t('review.logIn', { defaultValue: 'Log in' })}
        </Link>
      </p>
    </div>
  )
}

export default ReviewBlur
