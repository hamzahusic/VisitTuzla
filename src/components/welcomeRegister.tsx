import React from 'react'
import Link from 'next/link'

interface RegisterButtonProps {
  onClick?: () => void
}

const RegisterButtonWel: React.FC<RegisterButtonProps> = ({ onClick }) => {
  return (
    <Link href="/register">
      <button
        className="rounded-[50px] bg-black px-12 py-2 text-[20px] font-bold text-white hover:bg-gray-800"
        onClick={onClick}
      >
        Register
      </button>
    </Link>
  )
}

export default RegisterButtonWel
