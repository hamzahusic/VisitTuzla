'use client'
import '@/styles/globals.css'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useTranslation } from 'react-i18next'
import ImageReg from '@/assets/register_image.png'
import LogoImage from '@/assets/icons/logo.png'

const Register = () => {
  const [username, setUsername] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [error, setError] = useState<{
    username: string
    email: string
    password: string
    confirmPassword: string
    allFieldsMissing: string
  }>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    allFieldsMissing: '',
  })

  const router = useRouter()
  const { data: session, status } = useSession()
  const { t } = useTranslation()

  useEffect(() => {
    if (session) {
      router.push('/map')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="loader"></div>
      </div>
    )
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    // Clear all errors first
    const emptyErrors = {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      allFieldsMissing: '',
    }
    setError(emptyErrors)

    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError({
        ...emptyErrors,
        allFieldsMissing: 'Please fill in all fields.',
      })
      return
    }

    if (username.trim().length < 3) {
      setError({
        ...emptyErrors,
        username: '*Username must be at least 3 characters',
      })
      return
    }

    if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email.trim())
    ) {
      setError({ ...emptyErrors, email: '*Invalid email format' })
      return
    }

    if (password.trim().length < 8) {
      setError({
        ...emptyErrors,
        password: '*Password must be at least 8 characters long',
      })
      return
    }

    if (
      password.trim().length >= 8 &&
      password.trim() !== confirmPassword.trim()
    ) {
      setError({ ...emptyErrors, confirmPassword: '*Passwords do not match' })
      return
    }

    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    })

    if (!response.ok) {
      setError({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        allFieldsMissing:
          'Registration failed. Please try again. (Check if email already exists)',
      })
      return
    }

    const data: unknown = await response.json()
    console.log(data)
    router.push('/login')
  }

  if (session) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-lg">You are already logged in</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Column - Form */}
      <div className="flex w-full flex-col lg:w-1/2">
        {/* Mobile Image */}
        <div className="p-5 lg:hidden">
          <div className="relative h-48 w-full overflow-hidden rounded-lg">
            <Image
              src={ImageReg}
              alt="Register"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Form Container */}
        <div className="flex flex-1 flex-col justify-center px-6 pb-12 pt-5 sm:px-12 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-md lg:mx-0">
            {/* Logo */}
            <div className="mb-4">
              <Link href="/">
                <Image src={LogoImage} alt="Logo" width={50} height={50} />
              </Link>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h2 className="mb-2 text-2xl font-bold">
                {t('register.getStarted')}
              </h2>
              <p className="text-sm text-gray-600 dark:text-white/50">
                {t('register.subtitle')}
              </p>
            </div>

            {/* Divider */}
            <div className="mb-6 h-px w-full bg-gray-300 dark:bg-white/20"></div>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-4">
              {error.allFieldsMissing && (
                <div className="mb-2 rounded border border-red-600 p-2 text-sm text-red-500">
                  {t(error.allFieldsMissing)}
                </div>
              )}

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-1 block text-sm font-medium"
                >
                  {t('register.username')}
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-sm text-black placeholder:text-gray-400 focus:border-black focus:outline-none dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-white"
                />
                {error.username && (
                  <div className="pt-2 text-sm text-red-500">
                    {t(error.username)}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium"
                >
                  {t('register.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-sm text-black placeholder:text-gray-400 focus:border-black focus:outline-none dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-white"
                />
                {error.email && (
                  <div className="pt-2 text-sm text-red-500">
                    {t(error.email)}
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-sm font-medium"
                >
                  {t('register.password')}
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-sm text-black placeholder:text-gray-400 focus:border-black focus:outline-none dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-white"
                />
                {error.password && (
                  <div className="pt-2 text-sm text-red-500">
                    {t(error.password)}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1 block text-sm font-medium"
                >
                  {t('register.confirmPassword')}
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-sm text-black placeholder:text-gray-400 focus:border-black focus:outline-none dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-white"
                />
                {error.confirmPassword && (
                  <div className="pt-2 text-sm text-red-500">
                    {t(error.confirmPassword)}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-2xl bg-black px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                {t('register.button')}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center text-sm">
              <span className="text-gray-600 dark:text-white/50">
                {t('register.alreadyHaveAccount')}{' '}
              </span>
              <Link
                href="/login"
                className="font-bold text-black hover:text-blue-500 dark:text-white dark:hover:text-blue-400"
              >
                {t('register.login')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Image (Desktop only) */}
      <div className="relative hidden w-1/2 lg:block">
        <Image
          src={ImageReg}
          alt="Register"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}

export default Register
