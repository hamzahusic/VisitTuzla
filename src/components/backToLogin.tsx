'use client'

import { useTranslation } from "react-i18next"

const BackToLoginLink = () => {
  
  const { t } = useTranslation()

  return (
    <div className="mb-5 text-center text-sm text-black md:mb-5 md:mt-96 lg:mb-5">
      <a
        href="/login"
        className="ml-1 font-bold text-black hover:text-gray-500 md:ml-1 dark:text-white"
      >
        {t('back_to_login')}
      </a>
    </div>
  )
}

export default BackToLoginLink
