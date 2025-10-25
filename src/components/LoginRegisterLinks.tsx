import Link from 'next/link'

const LoginAndRegisterLinks = () => {
  return (
    <div className="z-50 flex items-center gap-[10px] text-[17px] lg:gap-4">
      <Link href={'/login'}>Login</Link>
      <Link
        href={'/register'}
        className="dark:border-[hsla(0, 0%, 100%, .3)] rounded-[20px] bg-black px-[11px] py-[10px] text-white dark:border dark:bg-white/20 md:px-[23px] md:py-[13px]"
      >
        Register
      </Link>
    </div>
  )
}

export default LoginAndRegisterLinks
