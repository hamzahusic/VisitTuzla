'use client'
import '@/styles/globals.css'
import React, { useEffect, useState } from 'react'

import Divider from '@/components/dividerLine'
import Logo from '@/components/logoRegister'
import LoginImage from '@/components/imageLogin'
import TextComponentLogin from '@/components/textOneLogin'
import LoginForm from '@/components/formLogin'
import LoginButton from '@/components/loginButton'
import LoginLink from '@/components/textLinkRegister'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const { t } = useTranslation()

  const { data: session, status } = useSession()

   useEffect(() => {
    if (!session) return

    if (session.user.role === 'admin') {
      router.push('/dashboard') 
    } else {
      router.push('/map') 
    }
  }, [session, router])


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email.trim() || !password.trim()) {
      setError(t('login.fillFields'))
      return
    }

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    })

    if (!result?.ok) {
      setError(t('login.invalidCredentials'))
    } else {
      router.push('/map')
    }
  }

  if (status === 'loading') {
    return <div>Loading...</div>
  }



  return !session ? (
    <div className="overflow-y: auto flex h-screen flex-col">
      <div className="overflow-y: auto md:flex md:h-full md:flex-row">
        <div className="absolute z-10 hidden md:ml-24 md:mt-24 md:block md:w-1/3 lg:ml-52 lg:w-1/4">
          <LoginButton onClick={(e) => handleLogin(e)} />
        </div>
        <div className="overflow-y: auto flex w-full justify-end md:h-1/2 md:w-full">
          <LoginImage />
        </div>
        <div className="absolute left-0 top-0 z-50">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="absolute left-0 top-0 hidden md:mt-0 md:block md:w-1/2">
          <TextComponentLogin />
        </div>
        {/*small*/}
        <div className="relative block md:hidden md:w-1/2">
          <TextComponentLogin />
        </div>
        <div className="absolute hidden md:ml-5 md:mt-60 md:block md:w-1/3 lg:w-1/4">
          <Divider />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative block px-5 md:hidden md:w-1/3">
          <Divider />
        </div>
        <div
          className={`absolute z-10 hidden md:ml-24 ${error ? 'md:mt-[280px]' : 'md:mt-80'} md:block md:w-1/3 lg:ml-52 lg:w-1/4`}
        >
          <LoginForm
            setEmail={setEmail}
            setPassword={setPassword}
            error={error}
          />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative block w-full px-5 md:hidden">
          <LoginForm
            setEmail={setEmail}
            setPassword={setPassword}
            error={error}
          />
        </div>

        {/*small*/}
        <div className="md:mt-30 relative block w-full px-5 md:hidden">
          <LoginButton onClick={(e) => handleLogin(e)} />
        </div>
        <div className="absolute hidden md:ml-24 md:mt-36 md:block md:w-1/3 lg:ml-52 lg:w-1/4">
          <LoginLink />
        </div>
        {/*small*/}
        <div className="md:mt-50 relative mt-2 block w-full px-5 md:hidden">
          <LoginLink />
        </div>
      </div>
    </div>
  ) : (
    <div>{t('login.alreadyLogged')}</div>
  )
}

export default Login
