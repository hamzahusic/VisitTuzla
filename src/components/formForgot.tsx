'use client'

import { type FormEvent, useState } from 'react'
import SendButton from './sendButton'
import { createClient } from '@/utils/supabase/client'
import { useTranslation } from 'react-i18next'

const ForgotForm = () => {
  const [email, setEmail] = useState<string>('')
  const [isPasswordSent, setPasswordSent] = useState<boolean>(false)

  const handlePasswordReset = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim() || email.length < 5) {
      return
    }

    try {
      const supabase = createClient()

      const {
        data: user,
        error: fetchError,
      }: { data: unknown; error: unknown } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single()

      if (fetchError ?? !user) {
        alert('No user found with this email address.')
        return
      }

      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: process.env.NEXT_PUBLIC_SITE_URL + '/update-password',
      })

      if (error ?? !data) {
        alert('Something went wrong, please try again!')
        setPasswordSent(false)
      }

      if (data) {
        setPasswordSent(true)
        localStorage.setItem('requested_password_change', 'true')
      }
    } catch (_error) {
      alert('An unexpected error occurred. Please try again later.')
      setPasswordSent(false)
    }
  }

  const { t } = useTranslation()

  return !isPasswordSent ? (
    <form className="w-full space-y-2" onSubmit={handlePasswordReset}>
      <div>
        <label htmlFor="email">{t('email_label')}</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="email@example.com"
          id="email"
          className="w-full rounded-2xl border border-gray-300 p-2 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
        />
        <SendButton
          content={t('send_to_email')}
          disabled={!email.trim() || email.length < 5}
        />
      </div>
    </form>
  ) : (
    <h1 className="font-gray-200 rounded-md bg-white px-4 py-2 text-2xl dark:bg-[#213343]">
      {t('password_reset_sent', { email })}
    </h1>
  )
}

export default ForgotForm
