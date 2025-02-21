import React from 'react'

interface SendButtonProps {
  onClick?: () => void
}

const SendButton: React.FC<SendButtonProps> = ({ onClick }) => {
  return (
    <button
      className="mt-5 w-full rounded-2xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800"
      onClick={onClick}
    >
      Send to email
    </button>
  )
}

export default SendButton
