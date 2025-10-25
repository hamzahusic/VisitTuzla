import Link from 'next/link'

const LoginAndRegisterLinks = () => {
  return (
    <div className="hide-on-focus z-50 flex items-center gap-[10px] text-[17px] lg:gap-4">
      <Link href={'/login'}>Login</Link>
      <Link
        href={'/register'}
        className="rounded-[20px] border border-black bg-black px-[11px] py-[10px] text-white dark:border-white/50 dark:bg-white/20 md:px-[23px] md:py-[13px]"
      >
        Register
      </Link>
    </div>
  )
}

export default LoginAndRegisterLinks
