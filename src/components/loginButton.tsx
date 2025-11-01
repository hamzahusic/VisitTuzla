import React from 'react'
import { useTranslation } from 'react-i18next'

interface LoginButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

const LoginButton: React.FC<LoginButtonProps> = ({ onClick }) => {
  
  const { t } = useTranslation()

  return (
    <button
      className="mt-5 h-1/3 w-full rounded-2xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800 md:mt-96"
      onClick={onClick}
    >
      {t('login.button')}
    </button>
  )
}

export default LoginButton
