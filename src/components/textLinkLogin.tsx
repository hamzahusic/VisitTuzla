import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const RegisterLink = () => {
    
const { t } = useTranslation()

  return (
    <div className="mb-5 text-center text-sm text-black md:mb-5 md:mt-64 lg:mb-5 dark:text-white/50">
      {t('register.alreadyHaveAccount')}      
      <Link
        href="/login"
        className="ml-1 font-bold text-black hover:text-blue-500 md:ml-1 dark:text-white"
      >
        {t('register.login')}
      </Link>
    </div>
  )
}

export default RegisterLink
