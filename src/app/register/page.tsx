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

const Register = () => {
  const [username, setUsername] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')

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

    if (
      !username ||
      !email ||
      !password ||
      !confirmPassword ||
      !email.includes('@') ||
      !email.includes('.') ||
      email.indexOf('@') > email.lastIndexOf('.') ||
      email.substring(email.indexOf('@'), email.indexOf('.')).length < 2 ||
      email.substring(email.indexOf('.'), email.length).length <= 2 ||
      email.substring(0, email.indexOf('@')).length < 1
    ) {
      console.error('Please fill in all fields correctly')
      return
    }

    if (password !== confirmPassword || password.length < 8) {
      console.error(
        'Passwords do not match or password is less than 8 characters'
      )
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

    const data: {
      user: {
        id: string
        first_name: string
        last_name: string
        email: string
        img: string | null
      }
    } = await response.json()

    if (response.ok) {
      console.log(response)
      console.log(data)
      router.push('/login')
    } else {
      console.error('Failed to register user')
    }
  }

  return !session ? (
    <div className="overflow-y: auto flex h-screen flex-col">
      <div className="overflow-y: auto md:flex md:h-full md:flex-row">
        <div className="absolute z-10 hidden space-y-0 md:mb-0 md:ml-24 md:mt-60 md:block md:w-1/3 lg:mb-0 lg:ml-52 lg:w-1/4">
          <RegisterButton onClick={(e) => handleRegister(e)} />
        </div>
        <div className="overflow-y: auto flex w-full justify-end md:h-1/2 md:w-full">
          <RegisterImage />
        </div>
        <div className="bottom-50 absolute left-0 top-0 space-y-0">
          <Logo />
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
        <div className="absolute z-10 hidden md:mb-0 md:ml-24 md:mt-80 md:block md:w-1/3 lg:mb-0 lg:ml-52 lg:w-1/4">
          <RegisterForm
            setUsername={setUsername}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
          />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative block w-full px-5 md:hidden">
          <RegisterForm
            setUsername={setUsername}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
          />
        </div>

        {/*small*/}
        <div className="relative mr-5 mt-4 block w-full px-5 md:hidden">
          <RegisterButton onClick={(e) => handleRegister(e)} />
        </div>
        <div className="absolute hidden md:ml-24 md:mt-96 md:block md:w-1/3 lg:ml-52 lg:w-1/4">
          <RegisterLink />
        </div>
        {/*small*/}
        <div className="relative mt-2 block w-full px-5 md:hidden">
          <RegisterLink />
        </div>
      </div>
    </div>
  ) : (
    <div>You are already logged in</div>
  )
}

export default Register
