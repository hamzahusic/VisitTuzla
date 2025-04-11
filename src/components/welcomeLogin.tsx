import React from 'react'
import Link from 'next/link'

interface LoginButtonProps {
  onClick?: () => void
}

const LoginButtonWel: React.FC<LoginButtonProps> = ({ onClick }) => {
  return (
    <Link href="/login">
      <button
        className="rounded-[50px] bg-white px-14 py-2 text-[20px] font-bold text-black hover:bg-gray-800"
        onClick={onClick}
      >
        Login
      </button>
    </Link>
  )
}

export default LoginButtonWel
