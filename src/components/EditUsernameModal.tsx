'use client'

import type React from 'react'

import { useState, useEffect } from 'react'
import { createClient } from '../utils/supabase/client'
import { X, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const supabase = createClient()

interface EditUsernameModalProps {
  userEmail: string
  currentName: string
  onClose: () => void
  onUpdate: (newName: string) => void
}

const EditUsernameModal = ({
  userEmail,
  currentName,
  onClose,
  onUpdate,
}: EditUsernameModalProps) => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { t } = useTranslation()


  useEffect(() => {
    const nameParts = currentName.split(' ')
    if (nameParts.length > 0) {
      setFirstName(nameParts[0] ?? '')
      setLastName(nameParts.slice(1).join(' ') ?? '')
    }
  }, [currentName])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName.trim()) {
      setError(t('profile.firstNameRequired'))
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      const { data, error: updateError } = await supabase
        .from('users')
        .update({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
        })
        .eq('email', userEmail)
        .select()

      if (updateError) {
        console.error('Database update error:', updateError)
        setError(updateError.message || 'Failed to update username')
        return
      }

      console.log('Updated user:', data)

      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()
      onUpdate(fullName)
      onClose()
    } catch (err) {
      console.error('Error updating username:', err)
      setError('An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }



  return (
    <div
      className="fixed inset-0 z-[999] !ml-0 flex items-center justify-center bg-black bg-opacity-50 p-[1rem]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-[#213343]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between dark:bg-[#213343]">
          <h2 className="text-lg font-semibold dark:text-white">
            {t('profile.editUsername')}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 transition-colors hover:text-gray-700 dark:bg-[#213343]"
            disabled={isSubmitting}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6 space-y-4 dark:bg-[#213343] dark:text-white">
            <div>
              <label
                htmlFor="firstName"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
              >
                {t('profile.firstName')}
              </label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700"
                placeholder={t('profile.enterFirstName')}
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
              >
                {t('profile.lastName')}
              </label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700"
                placeholder={t('profile.enterLastName')}
                disabled={isSubmitting}
              />
            </div>

            {error && <div className="py-1 text-sm text-red-500">{error}</div>}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className={`rounded bg-gray-200 px-4 py-2 transition-colors hover:bg-gray-300 dark:text-black ${
                isSubmitting ? 'cursor-not-allowed opacity-50' : ''
              }`}
            >
              {t('profile.cancel')}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex items-center rounded bg-black px-4 py-2 font-medium text-white transition-colors hover:bg-black ${
                isSubmitting ? 'cursor-not-allowed opacity-90' : ''
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('profile.saveChanges')}
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditUsernameModal
