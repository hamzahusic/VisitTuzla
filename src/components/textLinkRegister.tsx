import Link from 'next/link'

const LoginLink = () => {
  return (
    <div className="mb-5 text-center text-sm text-black md:mb-5 md:mt-96 lg:mb-5 dark:text-white/50">
      <div className="mb-2">
        <Link
          href="/forgot-password"
          className="font-bold text-black hover:text-blue-500 dark:text-white"
        >
          Forgot password?
        </Link>
      </div>
      Do not have an account?
      <Link
        href="/register"
        className="ml-1 font-bold text-black hover:text-blue-500 md:ml-1 dark:text-white"
      >
        Register
      </Link>
    </div>
  )
}

export default LoginLink
