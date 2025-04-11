import React from 'react'
import Link from 'next/link'

interface MapButtonProps {
  onClick?: () => void
}

const MapButtonWel: React.FC<MapButtonProps> = ({ onClick }) => {
  return (
    <Link href="/map">
      <button
        className="mt-2 rounded-[50px] bg-transparent px-2 py-2 text-lg font-bold text-white hover:text-gray-800"
        onClick={onClick}
      >
        Go To Map
      </button>
    </Link>
  )
}

export default MapButtonWel
