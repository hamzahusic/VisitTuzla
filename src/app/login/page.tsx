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
import ModalContainer from '@/components/ModalContainer'
import { Lock } from 'lucide-react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [timedOutUntil, setTimedOutUntil] = useState<string | null>(null)

  const closeModal = () => setShowModal(false)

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
    setTimedOutUntil(null)

    if (!email.trim() || !password.trim()) {
      setError(t('login.fillFields'))
      return
    }

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      })

      if (result?.error) {
        if (result.error.startsWith('TIMEDOUT:')) {
          const timeoutDate = result.error.split('TIMEDOUT:')[1]
          setTimedOutUntil(timeoutDate ?? null)
          setShowModal(true)
        } else if (result.error === 'invalid credentials') {
          setError(t('login.invalidCredentials'))
        } else {
          setError('An unexpected error occurred. Please try again.')
        }
      }
    } catch (_err) {
      setError('An unexpected error occurred')
    }
  }

  if (status === 'loading') {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="loader"></div>
      </div>
    )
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
      <ModalContainer
        modalState={showModal}
        closeModal={closeModal}
        modalTitle="User Timeout"
      >
        <div className="min-w-[300px] space-y-4 py-4 text-center">
          <p className="flex items-center justify-center rounded-md border border-red-400 bg-red-50 px-4 py-2 text-lg font-semibold text-red-600">
            Account Temporarily Locked
            <Lock className="ml-2 inline-block" size={20} />
          </p>
          <p>For security reasons, your account has been temporarily locked.</p>
          <p>
            You can try again after:{' '}
            <b>
              {timedOutUntil ? new Date(timedOutUntil).toLocaleString() : '-'}
            </b>
          </p>
          <p className="text-sm text-gray-500">
            If you believe this is a mistake, please contact support.
          </p>
        </div>
      </ModalContainer>
    </div>
  ) : (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="loader"></div>
    </div>
  )
}

export default Login
