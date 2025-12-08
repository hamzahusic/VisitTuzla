import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const LoginAndRegisterLinks = () => {
  const { t } = useTranslation()

  return (
    <div className="hide-on-focus z-50 -mr-4 flex items-center gap-[10px] text-[17px] sm:-mr-0 lg:gap-4">
      <Link href={'/login'} className="hidden min-[375px]:block">
        {t('auth.login')}
      </Link>
      <Link
        href={'/register'}
        className="hidden rounded-[20px] border border-black bg-black px-[11px] py-[10px] text-white dark:border-white/50 dark:bg-white/20 min-[375px]:block md:px-[23px] md:py-[13px]"
      >
        {t('auth.register')}
      </Link>
      <Link
        href={'/login'}
        className="text-nowrap rounded-[20px] border border-black bg-black px-[11px] py-[10px] text-white dark:border-white/50 dark:bg-white/20 min-[375px]:hidden md:px-[23px] md:py-[13px]"
      >
        Sign In
      </Link>
    </div>
  )
}

export default LoginAndRegisterLinks
