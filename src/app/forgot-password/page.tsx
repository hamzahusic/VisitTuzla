'use client'
import '@/styles/globals.css'
import React from 'react'

import Logo from '@/components/logoForgot'
import TextForgot from '@/components/textForgot'
import ForgotForm from '@/components/formForgot'
import SendButton from '@/components/sendButton'
import BackToLoginLink from '@/components/backToLogin'

const ForgotPassword = () => {
  return (
    <div className="mt-0 flex h-screen flex-col items-center justify-center bg-gray-100 pt-0">
      {/* Logo u gornjem lijevom uglu */}
      <div className="absolute left-4 top-4">
        <Logo />
      </div>

      {/* Glavni centrirani sadržaj */}
      <div className="flex w-full max-w-md flex-col items-center space-y-6 px-4">
        <TextForgot />

        <ForgotForm />

        <SendButton />

        <BackToLoginLink />
      </div>
    </div>
  )
}

export default ForgotPassword
