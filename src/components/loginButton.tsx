import React from 'react'

interface LoginButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

const LoginButton: React.FC<LoginButtonProps> = ({ onClick }) => {
  return (
    <button
      className="mt-5 h-1/3 w-full rounded-2xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800 md:mt-96"
      onClick={onClick}
    >
      Login
    </button>
  )
}

export default LoginButton
