'use client'

import { type FormEvent, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import SendButton from '@/components/sendButton'
import Link from 'next/link'

const UpdatePasswordForm = () => {
  const [password, setPassword] = useState<string>('')
  const [passwordCheck, setPasswordCheck] = useState<string>('')
  const [isPasswordUpdated, setPasswordUpdated] = useState<boolean>(false)

  const handlePasswordUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!password.trim() || password.length < 8 || password !== passwordCheck) {
      alert(
        'Please enter correct password, password needs to be eight characters long or more'
      )
      return
    }

    const supabase = createClient()
    const { data, error } = await supabase.auth.updateUser({
      password: password,
    })

    if (error ?? !data) {
      alert('Something went wrong, please try again!')
      setPasswordUpdated(false)
      return
    }

    setPasswordUpdated(true)
    localStorage.setItem('requested_password_change', 'false')
  }

  return !isPasswordUpdated ? (
    <form className="w-full space-y-3" onSubmit={handlePasswordUpdate}>
      <div>
        <label htmlFor="email">New password*</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Please enter new password"
          id="password"
          className="w-full rounded-2xl border border-gray-300 p-2 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
        />
      </div>
      <div>
        <label htmlFor="passwordcheck">Enter new password again*</label>
        <input
          value={passwordCheck}
          onChange={(e) => setPasswordCheck(e.target.value)}
          type="password"
          placeholder="Please enter new password"
          id="passwordcheck"
          className="w-full rounded-2xl border border-gray-300 p-2 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
        />
        <SendButton content="Update password" />
      </div>
    </form>
  ) : (
    <div className="flex w-full flex-col justify-center">
      <h1 className="font-gray-200 rounded-md bg-white px-4 py-2 text-2xl">
        Password is updated successfully!
      </h1>
      <Link
        href={'/map'}
        className="w-full pt-2 text-center font-semibold underline"
      >
        Go to map
      </Link>
    </div>
  )
}

export default UpdatePasswordForm
