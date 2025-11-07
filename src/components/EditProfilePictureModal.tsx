'use client'

import { useState, useRef } from 'react'
import { createClient } from '../utils/supabase/client'
import { X, Upload, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const supabase = createClient()

interface EditProfilePictureModalProps {
  userEmail: string
  currentImage?: string
  onClose: () => void
  onUpdate: (newImgUrl: string) => void
}

const EditProfilePictureModal = ({
  userEmail,
  currentImage,
  onClose,
  onUpdate,
}: EditProfilePictureModalProps) => {

  const { t } = useTranslation()

  const [uploading, setUploading] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setSelectedFile(file)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreviewImage(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setUploading(true)

    try {
      if (currentImage) {
        // Delete old image
        const oldFilePath = currentImage.split('/images/')[1]
        if (oldFilePath) {
          const { error: deleteError } = await supabase.storage
            .from('images')
            .remove([oldFilePath])

          if (deleteError) {
            console.warn('Failed to delete old image:', deleteError)
          } else {
            console.log('Old image deleted successfully')
          }
        }
      }

      // Upload new image
      const filePath = `user_images/${userEmail}-${Date.now()}`

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, selectedFile, { upsert: true })

      if (uploadError) {
        console.error('Upload error:', uploadError)
        alert('Failed to upload image. Please try again.')
        setUploading(false)
        return
      }

      const newImgUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/${filePath}`

      //Update user record in database
      const { data: updatedUser, error: updateError } = await supabase
        .from('users')
        .update({ img: newImgUrl })
        .eq('email', userEmail)
        .select()

      if (updateError) {
        console.error('Database update error:', updateError)
        alert('Failed to update profile. Please try again.')

        // Rollback: delete the newly uploaded image
        await supabase.storage.from('images').remove([filePath])

        setUploading(false)
        return
      }

      console.log('Updated user:', updatedUser)
      console.log('Generated Image URL:', newImgUrl)

      onUpdate(newImgUrl)
      onClose()
    } catch (error) {
      console.error('Unexpected error during upload:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleCancel = () => {
    if (previewImage) {
      URL.revokeObjectURL(previewImage)
    }

    setPreviewImage(null)
    setSelectedFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

    onClose()
  }

  const displayImage = previewImage ?? currentImage
  const hasNewImage = previewImage !== null

  return (
    <div
      className="fixed inset-0 z-[999] !ml-0 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={handleCancel}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-[#213343]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold dark:text-white">
            {t('profile.editProfilePicture')}
          </h2>
          <button
            onClick={handleCancel}
            className="text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            disabled={uploading}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-6 flex flex-col items-center">
          {/* Image Preview */}
          <div className="mb-4">
            {displayImage ? (
              <img
                src={displayImage}
                alt="Profile"
                className="h-32 w-32 rounded-full border-4 border-gray-200 object-cover dark:border-gray-600"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-gray-200 bg-[#6B9AC4] dark:border-gray-600">
                <span className="text-4xl font-semibold text-white">
                  {userEmail.substring(0, 2).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* File Input (Hidden) */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />

          {/* Select Photo Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 rounded-lg border-2 border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-800"
          >
            <Upload className="h-4 w-4" />
            {hasNewImage ? 'Choose Different Photo' : 'Select New Photo'}
          </button>

          {hasNewImage && (
            <p className="mt-2 text-sm text-green-600 dark:text-green-400">
              New photo selected
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={handleCancel}
            disabled={uploading}
            className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
          >
            {t('comment.cancel')}
          </button>

          <button
            onClick={handleUpload}
            disabled={uploading || !hasNewImage}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditProfilePictureModal
