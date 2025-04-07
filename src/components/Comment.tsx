'use client'

import { useState } from 'react'

const Comment = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex items-start gap-2">
      <div className="flex-shrink-0 overflow-hidden rounded-full border-[2px] border-black/60">
        <img
          src="/default-profile.png"
          alt="User profile picture"
          className="h-[30px] w-[30px] object-cover"
        />
      </div>
      <div>
        <div className="relative flex items-center justify-between">
          <p className="text-sm font-semibold">Gloria Adams</p>
          <button
            className="relative bottom-[7px] rounded-full p-[2px] text-xl font-bold"
            onClick={() => setIsOpen(!isOpen)}
          >
            ...
          </button>
          <div
            className={`absolute right-1 top-5 ${isOpen ? 'flex' : 'hidden'} w-[92px] flex-col items-start gap-1 rounded-[10px] border border-black/50 bg-white px-[12px] py-[10px] text-sm`}
          >
            <button className="w-full border-b border-black pb-[2px] text-start">
              Edit
            </button>
            <button>Delete</button>
          </div>
        </div>
        <p className="text-sm leading-4">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The point of
          using Lorem Ipsum is that
        </p>
      </div>
    </div>
  )
}

export default Comment
