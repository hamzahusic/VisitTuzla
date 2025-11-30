import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const LoginAndRegisterLinks = () => {
  const { t } = useTranslation()

  return (
    <div className="hide-on-focus z-50 -mr-4 flex items-center gap-[10px] text-[17px] sm:-mr-0 lg:gap-4">
      <Link href={'/login'}>{t('auth.login')}</Link>
      <Link
        href={'/register'}
        className="rounded-[20px] border border-black bg-black px-[11px] py-[10px] text-white dark:border-white/50 dark:bg-white/20 md:px-[23px] md:py-[13px]"
      >
        {t('auth.register')}
      </Link>
    </div>
  )
}

export default LoginAndRegisterLinks
