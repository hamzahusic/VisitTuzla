import BlueCommentImage from '@/assets/blur-comment.png'
import Image from 'next/image'
import Link from 'next/link'

const CommentBlur = () => {
  return (
    <div className="relative flex w-fit items-center justify-center">
      <Image
        src={BlueCommentImage}
        objectFit="cover"
        alt="Blur comment skeleton"
        width={500}
        height={30}
        className="object-cover rounded-xl brightness-100 dark:brightness-75 transition-all duration-300"
      />
      <p className="absolute text-center text-sm">
        Want to leave a comment?{' '}
        <Link href={'/login'} className="font-bold">
          Log in
        </Link>
      </p>
    </div>
  )
}

export default CommentBlur
