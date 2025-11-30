import type { Dispatch, FC } from 'react'
import { useTranslation } from 'react-i18next'

interface LoginFormProps {
  setEmail: Dispatch<React.SetStateAction<string>>
  setPassword: Dispatch<React.SetStateAction<string>>
  error: string | null
}

const LoginForm: FC<LoginFormProps> = ({ setEmail, setPassword, error }) => {
 
  const { t } = useTranslation()

  return (
    <form className="space-y-2">
      {error && (
        <div className="mb-2 rounded border border-red-600 p-2 text-sm text-red-500">
          {t(error)}
        </div>
      )}
      <div>
        <label htmlFor="email">{t('login.emailLabel')}</label>
        <input
          type="email"
          id="email"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="password" className="text-black dark:text-white">
          {t('login.passwordLabel')}
        </label>
        <input
          type="password"
          id="password"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
    </form>
  )
}

export default LoginForm
