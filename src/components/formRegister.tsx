import { type Dispatch, type FC } from 'react'
import { useTranslation } from 'react-i18next'

interface RegisterFormProps {
  setUsername: Dispatch<React.SetStateAction<string>>
  setEmail: Dispatch<React.SetStateAction<string>>
  setPassword: Dispatch<React.SetStateAction<string>>
  setConfirmPassword: Dispatch<React.SetStateAction<string>>
  error: {
    username: string
    email: string
    password: string
    confirmPassword: string
    allFieldsMissing: string
  }
}

const RegisterForm: FC<RegisterFormProps> = ({
  setUsername,
  setEmail,
  setPassword,
  setConfirmPassword,
  error,
}) => {

  const { t } = useTranslation()


  return (
    <form className="space-y-2 md:mt-4">
      {error.allFieldsMissing != '' && (
        <div className="text-sm text-red-500">{t(error.allFieldsMissing)}</div>
      )}
      <div>
        <label htmlFor="name">{t('register.username')}</label>
        <input
          type="text"
          id="name"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setUsername(e.target.value)}
        />
        {error.username != '' && (
          <div className="text-sm text-red-500">{t(error.username)}</div>
        )}
      </div>
      <div>
        <label htmlFor="email">{t('register.email')}</label>
        <input
          type="email"
          id="email"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setEmail(e.target.value)}
        />
        {error.email != '' && (
          <div className="text-sm text-red-500">{t(error.email)}</div>
        )}
      </div>
      <div>
        <label htmlFor="password">{t('register.password')}</label>
        <input
          type="password"
          id="password"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setPassword(e.target.value)}
        />
        {error.password != '' && (
          <div className="text-sm text-red-500">{t(error.password)}</div>
        )}
      </div>
      <div>
        <label htmlFor="confirmPassword">{t('register.confirmPassword')}</label>
        <input
          type="password"
          id="confirmPassword"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {error.confirmPassword != '' && (
          <div className="text-sm text-red-500">{t(error.confirmPassword)}</div>
        )}
      </div>
    </form>
  )
}

export default RegisterForm
