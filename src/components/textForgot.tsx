'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const TextForgot = () => {
  const { t } = useTranslation()

  return (
    <div className="items-left font-roboto mb-0 mt-1 flex flex-col sm:ml-0 md:ml-0 md:mt-0">
      <Link href="/">
        <Image
          src={'/logo.png'}
          width={40}
          height={40}
          alt="Visit Tuzla logo"
          className="mb-2 cursor-pointer"
        />
      </Link>
      <h2 className="mb-2 text-2xl font-bold">{t('forgot_password')}</h2>
      <p className="text-sm">{t('forgot_password_description')}</p>
    </div>
  )
}

export default TextForgot
