'use client'

import type React from 'react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Upload, X, MapPin, Clock, DollarSign, ImageIcon } from 'lucide-react'
import type { Establishment } from '@/types/types'
import { useTranslation } from 'react-i18next'

interface FormData {
  name: string
  type: string
  address: string
  open_time: string
  close_time: string
  average_price: string
  description: string
  latitude: string
  longitude: string
  image: File | null
}

interface EstablishmentFormProps {
  mode?: 'create' | 'update'
  establishmentId?: string
}

export function EstablishmentForm({
  mode = 'create',
  establishmentId,
}: EstablishmentFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    type: '',
    address: '',
    open_time: '',
    close_time: '',
    average_price: '',
    description: '',
    latitude: '',
    longitude: '',
    image: null,
  })

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { t } = useTranslation()

  useEffect(() => {
    if (mode === 'update' && establishmentId) {
      setIsLoading(true)
      const fetchEstablishment = async () => {
        try {
          const res = await fetch(`/api/establishments/${establishmentId}`)
          if (!res.ok) throw new Error('Failed to fetch establishment')
          const data = (await res.json()) as Establishment

          setFormData({
            name: data.name,
            type: data.type,
            address: data.address,
            open_time: data.open_time,
            close_time: data.close_time,
            average_price: data.average_price.toString(),
            description: data.description,
            latitude: data.latitude.toString(),
            longitude: data.longitude.toString(),
            image: null,
          })

          setImagePreview(data.images?.[0] ?? null)
        } catch (err) {
          console.error(err)
        } finally {
          setIsLoading(false)
        }
      }
      void fetchEstablishment()
    }
  }, [mode, establishmentId])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) setImagePreview(event.target.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }))
    setImagePreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const body = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== 'image') body.append(key, String(value).trim())
      })
      if (formData.image) body.append('image', formData.image)

      const url =
        mode === 'create'
          ? '/api/establishments'
          : `/api/establishments/${establishmentId}`
      const method = mode === 'create' ? 'POST' : 'PUT'

      const res = await fetch(url, { method, body })

      const rawData: unknown = await res.json()

      if ('error' in (rawData as Record<string, unknown>)) {
        const errorData = rawData as { error?: string }
        throw new Error(errorData.error ?? 'Something went wrong')
      }
      const data = rawData as Establishment

      //if (!res.ok) throw new Error('error' in data ? data.error : 'Something went wrong')

      alert(
        mode === 'create' ? 'Establishment created!' : 'Establishment updated!'
      )

      if (mode === 'create') {
        setFormData({
          name: '',
          type: '',
          address: '',
          open_time: '',
          close_time: '',
          average_price: '',
          description: '',
          latitude: '',
          longitude: '',
          image: null,
        })
        setImagePreview(null)
      } else {
        if ('images' in data && data.images.length > 0) {
          setImagePreview(data.images[0] ?? null)
        } else {
          setImagePreview(null)
        }
      }
    } catch (err) {
      console.error(err)
      if (err instanceof Error) alert(err.message)
      else alert('Unexpected error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData({
      name: '',
      type: '',
      address: '',
      open_time: '',
      close_time: '',
      average_price: '',
      description: '',
      latitude: '',
      longitude: '',
      image: null,
    })
    setImagePreview(null)
  }

  if (isLoading) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-primary"></div>
            <p>Loading establishment data...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          {mode === 'create'
            ? t('admin.create_title')
            : t('admin.update_title')}
        </CardTitle>
        <CardDescription>
          {mode === 'create'
            ? t('admin.create_description')
            : t('admin.update_description')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t('admin.name')} *</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder={t('admin.placeholder_name')}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">{t('admin.type')} *</Label>
              <Input
                id="type"
                type="text"
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                placeholder={t('admin.placeholder_type')}
                required
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address">{t('admin.address')} *</Label>
            <Input
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder={t('admin.placeholder_address')}
              required
            />
          </div>

          {/* Operating Hours */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="open_time" className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {t('admin.opening_time')} *
              </Label>
              <Input
                id="open_time"
                type="time"
                value={formData.open_time}
                onChange={(e) => handleInputChange('open_time', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="close_time" className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {t('admin.closing_time')} *
              </Label>
              <Input
                id="close_time"
                type="time"
                value={formData.close_time}
                onChange={(e) =>
                  handleInputChange('close_time', e.target.value)
                }
                required
              />
            </div>
          </div>

          {/* Average Price */}
          <div className="space-y-2">
            <Label htmlFor="average_price" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" /> {t('admin.average_price')} *
            </Label>
            <Input
              id="average_price"
              type="number"
              step="0.01"
              min="0"
              value={formData.average_price}
              onChange={(e) =>
                handleInputChange('average_price', e.target.value)
              }
              placeholder="0.00"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">{t('admin.description')} *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder={t('admin.placeholder_description')}
              rows={4}
              required
            />
          </div>

          {/* Coordinates */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="latitude">{t('admin.latitude')} *</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => handleInputChange('latitude', e.target.value)}
                placeholder={t('admin.placeholder_latitude')}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">{t('admin.longitude')} *</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => handleInputChange('longitude', e.target.value)}
                placeholder={t('admin.placeholder_longitude')}
                required
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" /> {t('admin.image')} *
            </Label>

            {!imagePreview ? (
              <div className="flex w-full items-center justify-center">
                <label
                  htmlFor="image-upload"
                  className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/50 transition-colors hover:bg-muted/75"
                >
                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">
                        {t('admin.click_to_upload')}
                      </span>{' '}
                      {t('admin.or_drag')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t('admin.file_types')}
                    </p>
                  </div>
                  <input
                    id="image-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={imagePreview || '/placeholder.svg'}
                  alt="Preview"
                  className="h-48 w-full rounded-lg border object-cover"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute right-2 top-2"
                  onClick={removeImage}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {mode === 'create' ? (
              <Button
                type="button"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={handleReset}
              >
                {t('admin.reset_form')}
              </Button>
            ) : (
              <Button
                asChild
                type="button"
                variant="outline"
                className="flex-1 bg-transparent"
              >
                <Link href="/dashboard">{t('admin.cancel')}</Link>
              </Button>
            )}
            <Button
              type="submit"
              className="flex-1 dark:text-blue-900"
              disabled={
                isSubmitting ||
                !formData.name ||
                !formData.type ||
                !formData.address ||
                !formData.open_time ||
                !formData.close_time ||
                !formData.average_price ||
                !formData.description ||
                !formData.latitude ||
                !formData.longitude ||
                isLoading ||
                (mode === 'update' && !establishmentId) ||
                !imagePreview
              }
            >
              {isSubmitting
                ? mode === 'create'
                  ? t('admin.creating_establishment')
                  : t('admin.updating_establishment')
                : mode === 'create'
                  ? t('admin.create_establishment')
                  : t('admin.update_establishment')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
