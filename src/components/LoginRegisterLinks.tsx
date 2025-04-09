import Link from 'next/link'

const LoginAndRegisterLinks = () => {
  return (
    <div className="flex items-center gap-[10px] text-[17px] lg:gap-4 z-50">
      <Link href={'/login'}>Login</Link>
      <Link
        href={'/register'}
        className="rounded-[20px] bg-black px-[11px] py-[10px] text-white md:px-[23px] md:py-[13px]"
      >
        Register
      </Link>
    </div>
  )
}

export default LoginAndRegisterLinks
