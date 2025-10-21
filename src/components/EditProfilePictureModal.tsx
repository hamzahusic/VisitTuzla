'use client'

import { useState } from 'react'
import { createClient } from '../utils/supabase/client'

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
  const [uploading, setUploading] = useState(false)

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    if (!file) return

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
        <h2 className="text-lg font-semibold">Edit Profile Picture</h2>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          disabled={uploading}
        />
        <button
          onClick={onClose}
          className="mt-3 rounded bg-gray-300 px-4 py-2 dark:text-black"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export default EditProfilePictureModal
