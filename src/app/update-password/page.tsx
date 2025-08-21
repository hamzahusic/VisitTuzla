'use client'

import UpdatePasswordForm from '@/components/UpdatePasswordForm'
import { useRouter } from 'next/navigation'

const UpdatePassword = () => {
  const router = useRouter()

  if (
    !localStorage.getItem('requested_password_change') ||
    localStorage.getItem('requested_password_change') == 'false'
  ) {
    router.push('/login')
    return
  }

  return (
    <div className="mt-0 flex h-screen flex-col items-center justify-center bg-gray-100 pt-0">
      <div className="flex w-full max-w-md flex-col items-center space-y-6 px-4">
        <h1 className="text-xl">
          Update password
          <span className="font-semibold"></span>
        </h1>
        <UpdatePasswordForm />
      </div>
    </div>
  )
}

export default UpdatePassword
