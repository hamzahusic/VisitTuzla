import React from 'react'
import { useTranslation } from 'react-i18next'

interface RegisterButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ onClick }) => {
  
  const { t } = useTranslation()

  return (
    <button
      className="w-full rounded-2xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800 md:mt-96"
      onClick={onClick}
    >
      {t('register.button')}
    </button>
  )
}

export default RegisterButton
