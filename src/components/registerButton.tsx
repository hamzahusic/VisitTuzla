import React from 'react'

interface RegisterButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ onClick }) => {
  return (
    <button
      className="w-full rounded-4xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800 md:mt-96"
      onClick={onClick}
    >
      Register
    </button>
  )
}

export default RegisterButton
