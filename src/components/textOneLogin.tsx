import { useTranslation } from "react-i18next"

const TextComponentLogin = () => {
  const { t } = useTranslation()

  return (
    <div className="items-left font-roboto sm:ml-34 mb-0 ml-5 mt-1 flex flex-col md:ml-24 md:mt-48 lg:ml-52">
      <h2 className="mb-2 text-2xl font-bold">{t('login.welcomeBack')}</h2>
      <p className="text-sm dark:text-white/50">{t('login.subtitle')}</p>
    </div>
  )
}

export default TextComponentLogin
