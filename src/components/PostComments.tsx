'use state'

import { useSession } from 'next-auth/react'
import Comment from './Comment'
import CommentBlur from './CommentBlur'
import {
  type Comments,
  type CommentUser,
  type Establishment,
} from '@/types/types'
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useTranslation } from 'react-i18next'

const PostComments = ({ post }: { post: Establishment | undefined }) => {
  const { data: session } = useSession()
  const [comments, setComments] = useState<Comments[]>([])
  const [newComment, setNewComment] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (post?.id) {
      void getComments()
    }
  }, [post?.id])

  const getComments = async () => {
    try {
      setComments([])
      const supabase = createClient()

      const { data: establishment_resources, error } = await supabase
        .from('establishment_resources')
        .select(
          `
            id,
            content,
            users (
              id,
              first_name,
              last_name,
              img
            )
          `
        )
        .eq('location_id', post?.id)
        .eq('type', 'comment')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching comments:', error)
        return
      }

      if (establishment_resources && establishment_resources.length > 0) {
        const formattedComments = establishment_resources.map((item) => ({
          id: item.id as number,
          content: item.content as string,
          users: Array.isArray(item.users)
            ? (item.users[0] as CommentUser)
            : (item.users as CommentUser),
        }))

        setComments(formattedComments)
      }
    } catch (error) {
      console.error('Error in getComments:', error)
    }
  }

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !session || !post?.id) return

    setIsLoading(true)
    try {
      const supabase = createClient()

      const { data, error } = await supabase
        .from('establishment_resources')
        .insert({
          type: 'comment',
          content: newComment,
          location_id: post.id,
          user_id: session.user.id,
        }).select(`
          id,
          content,
          users (
            id,
            first_name,
            last_name,
            img
          )
        `)

      if (error) {
        console.error('Error posting comment:', error)
        return
      }

      if (data && data.length > 0) {
        setComments([
          ...data.map((item) => ({
            id: item.id as number,
            content: item.content as string,
            users: Array.isArray(item.users)
              ? (item.users[0] as CommentUser)
              : (item.users as CommentUser),
          })),
          ...comments,
        ])

        setNewComment('')
      }
    } catch (error) {
      console.error('Error in handleSubmitComment:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const { t } = useTranslation()

  return (
    <div className="w-full">
      {/* Leave a comment interface*/}
      {session ? (
        <div className="flex items-center gap-[8px]">
          <div className="flex-shrink-0 overflow-hidden rounded-full border-[2px] border-black/60">
            {session.user.img ? (
              <img
                src={session?.user.img}
                alt="User profile picture"
                className="h-[30px] w-[30px] object-cover"
              />
            ) : (
              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#6b7279]">
                <p className="text-xl font-semibold text-white">
                  {`${session.user.first_name?.[0] ?? ''}${session.user.last_name?.[0] ?? ''}`}
                </p>
              </div>
            )}
          </div>
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t('comment.placeholder', {
              defaultValue: 'Share your thoughts',
            })}
            className="flex-1 rounded-[10px] border border-black/20 bg-[#F9F9F9] px-[10px] py-[8px] text-sm font-light outline-none dark:bg-[#4f5c6e]"
          />
          <button
            onClick={handleSubmitComment}
            disabled={isLoading || !newComment.trim()}
            className="rounded-[10px] bg-[#118FF0] px-[20px] py-[8px] text-sm text-white disabled:bg-[#118FF0]/50"
          >
            {isLoading
              ? t('comment.sending', { defaultValue: 'Sending...' })
              : t('comment.send')}
          </button>
        </div>
      ) : (
        <CommentBlur />
      )}
      {/* List of all post comments*/}
      <div className="custom-scrollbar mt-[24px] flex h-auto max-h-[170px] flex-col gap-4 overflow-y-scroll pr-[5px]">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Comment
              key={comment.id}
              comment={comment}
              setComments={setComments}
            />
          ))
        ) : (
          <p className="w-full text-center text-gray-500">
            {t('comment.noComments', {
              defaultValue: 'No comments on this post!',
            })}
          </p>
        )}
      </div>
    </div>
  )
}

export default PostComments
