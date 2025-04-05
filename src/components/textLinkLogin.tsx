import Link from 'next/link'

const RegisterLink = () => {
  return (
    <div className="mb-5 text-center text-sm text-black md:mb-5 md:mt-72 lg:mb-5 dark:text-white/50">
      Already have an account?
      <Link
        href="/login"
        className="ml-1 font-bold text-black hover:text-blue-500 md:ml-1 dark:text-white"
      >
        Login
      </Link>
    </div>
  )
}

export default RegisterLink
