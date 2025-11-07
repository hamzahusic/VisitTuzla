import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const LoginLink = () => {
  
  const { t } = useTranslation()

  return (
    <div className="mb-5 text-center text-sm text-black md:mb-5 md:mt-96 lg:mb-5 dark:text-white/50">
      <div className="mb-2">
        <Link
          href="/forgot-password"
          className="font-bold text-black hover:text-blue-500 dark:text-white"
        >
          {t('login.forgotPassword')}
        </Link>
      </div>
      {t('login.noAccount')}{' '}
      <Link
        href="/register"
        className="ml-1 font-bold text-black hover:text-blue-500 md:ml-1 dark:text-white"
      >
        {t('login.register')}
      </Link>
    </div>
  )
}

export default LoginLink
