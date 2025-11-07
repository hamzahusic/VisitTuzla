'use client'

import UpdatePasswordForm from '@/components/UpdatePasswordForm'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const UpdatePassword = () => {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)

  useEffect(() => {
    const checkIfRequestedPasswordChange = () => {
      const requestedChange = localStorage.getItem('requested_password_change')
      return requestedChange === 'true'
    }

    if (!checkIfRequestedPasswordChange()) {
      router.push('/login')
      setIsAuthorized(false)
    } else {
      setIsAuthorized(true)
    }
  }, [router])

  const { t } = useTranslation()

  if (isAuthorized === null) {
    return (
      <div className="mt-0 flex h-screen flex-col items-center justify-center bg-gray-100 pt-0 dark:bg-[#213343]">
        <div className="text-gray-600">{t('loading')}</div>
      </div>
    )
  }

  if (!isAuthorized) {
    return null
  }

  return (
    <div className="mt-0 flex h-screen flex-col items-center justify-center bg-gray-100 pt-0 dark:bg-[#213343]">
      <div className="flex w-full max-w-md flex-col items-center space-y-6 px-4">
        <h1 className="text-xl">
          {t('update_password')}          
          <span className="font-semibold"></span>
        </h1>
        <UpdatePasswordForm />
      </div>
    </div>
  )
}

export default UpdatePassword
