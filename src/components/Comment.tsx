'use client'

import { type Comments } from '@/types/types'
import { useState } from 'react'

const Comment = ({ comment }: { comment: Comments }) => {
  const [isOpen, setIsOpen] = useState(false)

  // Close dropdown when clicking outside
  const handleClickOutside = () => {
    if (isOpen) {
      setIsOpen(false)
    }
  }

  // Use effect to add event listener for clicking outside
  if (typeof window !== 'undefined') {
    window.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('.dropdown-menu') === null) {
        handleClickOutside()
      }
    })
  }

  return (
    <div className="flex items-start gap-2">
      <div className="flex-shrink-0 overflow-hidden rounded-full border-[2px] border-black/60">
        {comment.users?.img ? (
          <img
            src={comment.users.img}
            alt="User profile picture"
            className="h-[30px] w-[30px] object-cover"
          />
        ) : (
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#6b7279]">
            <p className="text-xl font-semibold text-white">
              {`${comment.users?.first_name[0]}${comment.users?.last_name[0]}`}
            </p>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="relative flex items-center justify-between">
          <p className="text-sm font-semibold">
            {comment.users?.first_name + ' ' + comment.users?.last_name}
          </p>
          <button
            className="dropdown-menu relative bottom-[7px] rounded-full p-[2px] text-xl font-bold"
            onClick={(e) => {
              e.stopPropagation()
              setIsOpen(!isOpen)
            }}
          >
            ...
          </button>
          <div
            className={`dropdown-menu absolute right-1 top-5 ${
              isOpen ? 'flex' : 'hidden'
            } z-10 w-[92px] flex-col items-start gap-1 rounded-[10px] border border-black/50 bg-white px-[12px] py-[10px] text-sm shadow-md`}
          >
            <button className="w-full border-b border-black pb-[2px] text-start hover:text-[#118FF0]">
              Edit
            </button>
            <button className="w-full text-start hover:text-red-500">
              Delete
            </button>
          </div>
        </div>
        <p className="text-sm leading-4">{comment.content}</p>
      </div>
    </div>
  )
}

export default Comment
