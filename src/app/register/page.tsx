'use client'
import '@/styles/globals.css'
import React, { useEffect, useState } from 'react'

import RegisterImage from '@/components/imageRegister'
import Logo from '@/components/logoRegister'
import TextComponent from '@/components/textOneRegister'
import Divider from '@/components/dividerLine'
import RegisterForm from '@/components/formRegister'
import RegisterButton from '@/components/registerButton'
import RegisterLink from '@/components/textLinkLogin'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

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

  useEffect(() => {
    if (session) {
      router.push('/map')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return <div>Loading...</div>
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      allFieldsMissing: '',
    })

    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError({ ...error, allFieldsMissing: 'All fields are required' })
      return
    }

    if (username.trim().length < 3) {
      setError({
        ...error,
        username: '*Username must be at least 3 characters',
      })
      return
    }

    if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email.trim())
    ) {
      setError({ ...error, email: '*Invalid email format' })
      return
    }

    if (password.trim().length < 8) {
      setError({
        ...error,
        password: '*Password must be at least 8 characters long',
      })
      return
    }

    if (
      password.trim().length >= 8 &&
      password.trim() !== confirmPassword.trim()
    ) {
      setError({ ...error, confirmPassword: '*Passwords do not match' })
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
        ...error,
        allFieldsMissing:
          'Registration failed. Please try again. (Check if email already exists)',
      })
      return
    }

    const data: unknown = await response.json()

    console.log(data)
    router.push('/login')
  }

  return !session ? (
    <div className="overflow-y: auto flex h-screen flex-col">
      <div className="overflow-y: auto md:flex md:h-full md:flex-row">
        <div
          className={`absolute z-10 hidden space-y-0 md:mb-0 md:ml-24 ${error.email !== '' || error.password !== '' || error.confirmPassword !== '' ? 'md:mt-[270px]' : 'md:mt-52'} md:block md:w-1/3 lg:mb-0 lg:ml-52 lg:w-1/4`}
        >
          <RegisterButton onClick={(e) => handleRegister(e)} />
        </div>
        <div className="overflow-y: auto flex w-full justify-end md:h-1/2 md:w-full">
          <RegisterImage />
        </div>
        <div className="bottom-50 absolute left-0 top-0 z-50 space-y-0">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 top-0 hidden md:mt-0 md:block md:w-1/2">
          <TextComponent />
        </div>
        {/*small*/}
        <div className="relative block md:hidden md:w-1/2">
          <TextComponent />
        </div>
        <div className="absolute hidden md:ml-5 md:mt-60 md:block md:w-1/3 lg:w-1/4">
          <Divider />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative block px-5 md:hidden md:w-1/3">
          <Divider />
        </div>
        <div className="absolute z-10 hidden md:mb-0 md:ml-24 md:mt-[270px] md:block md:w-1/3 lg:mb-0 lg:ml-52 lg:w-1/4">
          <RegisterForm
            setUsername={setUsername}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
            error={error}
          />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative block w-full px-5 md:hidden">
          <RegisterForm
            setUsername={setUsername}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
            error={error}
          />
        </div>

        {/*small*/}
        <div className="relative mr-5 mt-4 block w-full px-5 md:hidden">
          <RegisterButton onClick={(e) => handleRegister(e)} />
        </div>
        <div
          className={`absolute hidden md:ml-24 ${error.email !== '' || error.password !== '' || error.confirmPassword !== '' ? 'md:mt-[420px]' : 'md:mt-[390px]'} md:block md:w-1/3 lg:ml-52 lg:w-1/4`}
        >
          <RegisterLink />
        </div>
        {/*small*/}
        <div className="relative mt-1 block w-full px-5 md:hidden">
          <RegisterLink />
        </div>
      </div>
    </div>
  ) : (
    <div>You are already logged in</div>
  )
}

export default Register
