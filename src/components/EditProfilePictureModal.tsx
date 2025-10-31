'use client'

import { useState } from 'react'
import { createClient } from '../utils/supabase/client'
import { useTranslation } from 'react-i18next'

const supabase = createClient()

interface EditProfilePictureModalProps {
  userEmail: string
  onClose: () => void
  onUpdate: (newImgUrl: string) => void
}

const EditProfilePictureModal = ({
  userEmail,
  onClose,
  onUpdate,
}: EditProfilePictureModalProps) => {

  const { t } = useTranslation()

  const [uploading, setUploading] = useState(false)
  const [fileName, setFileName] = useState(t('profile.noFileChosen'))


  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    setUploading(true)
    const filePath = `user_images/${userEmail}-${Date.now()}`

    const { error } = await supabase.storage
      .from('images')
      .upload(filePath, file, { upsert: true })

    if (error) {
      console.error('Upload error:', error)
      setUploading(false)
      return
    }

    const newImgUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/${filePath}`

    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update({ img: newImgUrl })
      .eq('email', userEmail)
      .select()

    if (updateError) {
      console.error('Database update error:', updateError)
    } else {
      console.log('Updated user:', updatedUser)
    }

    const { data: refreshedUser, error: fetchError } = await supabase
      .from('users')
      .select('img')
      .eq('email', userEmail)

    if (fetchError) {
      console.error('Error fetching updated user:', fetchError)
    } else {
      console.log('Updated img column value:', refreshedUser)
    }

    if (updateError) {
      console.error('Database update error:', updateError)
      setUploading(false)
      return
    }

    console.log('Generated Image URL:', newImgUrl)

    onUpdate(newImgUrl)
    setUploading(false)
    onClose()
  }


  return (
    <div
      className="fixed inset-0 z-[999] !ml-0 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="rounded-md bg-white p-5 shadow-lg dark:bg-[#213343]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold">{t('profile.editProfilePicture')}</h2>
        <div className="relative inline-block">
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={uploading}
            className="absolute opacity-0 w-full h-full cursor-pointer"
          />
          <label
            htmlFor="fileInput"
            className="border border-gray-300 rounded px-3 py-1 bg-gray-200 text-black cursor-pointer hover:bg-gray-300 dark:border-gray-600 dark:bg-[#34495e] dark:text-white dark:hover:bg-[#3c566f]"
          >
            {t('profile.chooseFile')}
          </label>
           <span className="px-3 text-gray-500 dark:text-gray-300 truncate max-w-xs">
            {fileName}
          </span>
        </div>

        <button
          onClick={onClose}
          className="mt-3 rounded bg-gray-300 px-4 py-2 dark:text-black"
        >
           {t('comment.cancel')}
        </button>
      </div>
    </div>
  )
}

export default EditProfilePictureModal
