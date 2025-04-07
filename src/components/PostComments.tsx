import { useSession } from 'next-auth/react'
import Comment from './Comment'
import CommentBlur from './CommentBlur'

const PostComments = () => {
  const { data: session } = useSession()

  return (
    <div className="w-full">
      {/* Leave a comment interface*/}
      {session ? (
        <div className="flex items-center gap-[8px]">
          <div className="flex-shrink-0 overflow-hidden rounded-full border-[2px] border-black/60">
            <img
              src="/default-profile.png"
              alt="User profile picture"
              className="h-[30px] w-[30px] object-cover"
            />
          </div>
          <input
            type="text"
            placeholder="Share your thoughts"
            className="flex-1 rounded-[10px] border border-black/20 bg-[#F9F9F9] px-[10px] py-[8px] text-sm font-light outline-none"
          />
          <button className="rounded-[10px] bg-[#118FF0] px-[20px] py-[8px] text-sm text-white">
            Send
          </button>
        </div>
      ) : (
        <CommentBlur />
      )}
      {/* List of all post comments*/}
      <div className="custom-scrollbar mt-[24px] flex h-auto max-h-[170px] flex-col gap-4 overflow-y-scroll pr-[5px]">
        <Comment />
        <Comment />
        <Comment />
      </div>
    </div>
  )
}

export default PostComments
