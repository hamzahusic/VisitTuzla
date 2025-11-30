'use client'

import { type Comments } from '@/types/types'
import { createClient } from '@/utils/supabase/client'
import { useSession } from 'next-auth/react'
import {
  type Dispatch,
  type SetStateAction,
  useState,
  useEffect,
  useRef,
} from 'react'
import { useTranslation } from 'react-i18next'

const Comment = ({
  comment,
  setComments,
}: {
  comment: Comments
  setComments: Dispatch<SetStateAction<Comments[]>>
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [newContent, setNewContent] = useState(comment.content)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const { data: session } = useSession()

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleDelete = async () => {
    if (
      !comment.id ||
      !session ||
      (session.user.id !== comment.users.id && session.user.role !== 'admin')
    )
      return
    setIsOpen(false)

    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('establishment_resources')
        .delete()
        .eq('id', comment.id)

      if (error) {
        console.error('Error deleting comment:')
        return
      }

      // Remove the comment from the state (Just updating frontend)
      setComments((prevComments) =>
        prevComments.filter((c) => c.id !== comment.id)
      )
    } catch (_error) {
      console.error('Error deleting comment:')
    }
  }

  const handleEdit = async () => {
    if (
      !comment.id ||
      !session ||
      session.user.id !== comment.users.id ||
      !newContent.trim()
    )
      return
    setIsEditing(false)
    setIsOpen(false)
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('establishment_resources')
        .update({ content: newContent })
        .eq('id', comment.id)

      if (error) {
        console.error('Error deleting comment:')
        return
      }
      // Remove the comment from the state
      setComments((prevComments) =>
        prevComments.map((c) =>
          c.id === comment.id ? { ...c, content: newContent } : c
        )
      )
    } catch (_error) {
      console.error('Error deleting comment:')
    }
  }

  const { t } = useTranslation()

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
              {`${comment.users.first_name?.[0] ?? ''}${comment.users.last_name?.[0] ?? ''}`}
            </p>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="relative flex items-center justify-between">
          <p className="text-sm font-semibold">
            {comment.users?.first_name + ' ' + (comment.users?.last_name ?? '')}
          </p>
          {session &&
          (session?.user.id === comment.users.id ||
            session?.user.role === 'admin') &&
          !isEditing ? (
            <div ref={dropdownRef} className="relative">
              <button
                className="dropdown-menu relative bottom-[7px] rounded-full p-[2px] text-xl font-bold"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsOpen(!isOpen)
                }}
              >
                ...
              </button>
              {session &&
              (session?.user.id === comment.users.id ||
                session?.user.role === 'admin') ? (
                <div
                  className={`dropdown-menu absolute right-1 top-5 z-50 ${
                    isOpen ? 'flex' : 'hidden'
                  } z-10 w-[92px] flex-col items-start gap-1 rounded-[10px] border border-black/50 bg-white px-[12px] py-[10px] text-sm shadow-md dark:border-white/50 dark:bg-[#334155]`}
                >
                  {session?.user.role === 'user' ||
                  session?.user.id == comment.users.id ? (
                    <button
                      className="w-full border-b border-black pb-[2px] text-start hover:text-[#118FF0] dark:border-white/50"
                      onClick={() => {
                        setIsEditing(true)
                        setIsOpen(false)
                      }}
                    >
                      {t('comment.edit')}
                    </button>
                  ) : null}

                  <button
                    className="w-full text-start hover:text-red-500"
                    onClick={handleDelete}
                  >
                    {t('comment.delete')}
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
        {isEditing ? (
          <div className="mt-2">
            <input
              type="text"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder={t('comment.editYourComment')}
              className="w-full rounded-[10px] border border-black/20 bg-[#F9F9F9] px-[10px] py-[8px] text-sm font-light outline-none dark:bg-[#4f5c6e]"
            />
            <div className="flex items-center">
              <button
                onClick={() => handleEdit()}
                className="mt-2 rounded-[10px] bg-[#118FF0] px-[20px] py-[8px] text-sm text-white"
              >
                {t('comment.send')}
              </button>
              <button
                onClick={() => {
                  setIsEditing(false)
                  setNewContent(comment.content)
                  setIsOpen(false)
                }}
                className="ml-1 mt-2 rounded-[10px] border border-black/20 bg-white px-[20px] py-[8px] text-sm text-black"
              >
                {t('comment.cancel')}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm leading-4">{comment.content}</p>
        )}
      </div>
    </div>
  )
}

export default Comment
