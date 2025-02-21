import React from 'react'
import Link from 'next/link'

interface MapButtonProps {
  onClick?: () => void
}

const MapButtonWel: React.FC<MapButtonProps> = ({ onClick }) => {
  return (
    <Link href="/map">
      <button
        className="rounded-2xl bg-transparent px-2 py-2 font-bold text-white hover:text-gray-800"
        onClick={onClick}
      >
        Go To Map
      </button>
    </Link>
  )
}

export default MapButtonWel
