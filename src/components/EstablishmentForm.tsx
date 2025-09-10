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
  initialData?: Partial<FormData>
  initialImageUrl?: string
}

export function EstablishmentForm({
  mode = 'create',
  initialData = {},
  initialImageUrl,
}: EstablishmentFormProps) {
  const [formData, setFormData] = useState<FormData>(() => {
    if (mode === 'create' && typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('establishment-form')
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormData>
        return {
          name: parsed.name ?? '',
          type: parsed.type ?? '',
          address: parsed.address ?? '',
          open_time: parsed.open_time ?? '',
          close_time: parsed.close_time ?? '',
          average_price: parsed.average_price ?? '',
          description: parsed.description ?? '',
          latitude: parsed.latitude ?? '',
          longitude: parsed.longitude ?? '',
          image: null,
        }
      }
    }

    return {
      name: initialData.name ?? '',
      type: initialData.type ?? '',
      address: initialData.address ?? '',
      open_time: initialData.open_time ?? '',
      close_time: initialData.close_time ?? '',
      average_price: initialData.average_price ?? '',
      description: initialData.description ?? '',
      latitude: initialData.latitude ?? '',
      longitude: initialData.longitude ?? '',
      image: null,
    }
  })

  const [imagePreview, setImagePreview] = useState<string | null>(
    initialImageUrl ?? null
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (mode === 'create') {
      const dataToSave = { ...formData, image: null } // Don't save file objects
      sessionStorage.setItem('establishment-form', JSON.stringify(dataToSave))
    }
  }, [formData, mode])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))

      // Create preview URL
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }))
    setImagePreview(null)
  }

  const handleReset = () => {
    const emptyForm = {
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
    }
    setFormData(emptyForm)
    setImagePreview(null)
    if (mode === 'create') {
      sessionStorage.removeItem('establishment-form')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log('Form submitted:', formData)
    setIsSubmitting(false)

    if (mode === 'create') {
      sessionStorage.removeItem('establishment-form')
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
  }

  return (
    <Card className="mx-auto max-w-2xl bg-white dark:bg-[#213343]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 ">
          <MapPin className="h-5 w-5" />
          {mode === 'create'
            ? 'Create New Establishment'
            : 'Update Establishment'}
        </CardTitle>
        <CardDescription>
          {mode === 'create'
            ? 'Add a new establishment with all the required details and an optional image.'
            : 'Update the establishment details and image.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter establishment name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type *</Label>
              <Input
                id="type"
                type="text"
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                placeholder="e.g., Restaurant, Cafe, Bar"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Input
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Enter full address"
              required
            />
          </div>

          {/* Operating Hours */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="open_time" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Opening Time *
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
                <Clock className="h-4 w-4" />
                Closing Time *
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
              <DollarSign className="h-4 w-4" />
              Average Price *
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
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe the establishment..."
              rows={4}
              required
            />
          </div>

          {/* Coordinates */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude *</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => handleInputChange('latitude', e.target.value)}
                placeholder="e.g., 40.7128"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude *</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => handleInputChange('longitude', e.target.value)}
                placeholder="e.g., -74.0060"
                required
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Establishment Image *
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
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG or JPEG (MAX. 10MB)
                    </p>
                  </div>
                  <input
                    id="image-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                    required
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
                Reset Form
              </Button>
            ) : (
              <Button
                asChild
                type="button"
                variant="outline"
                className="flex-1 bg-transparent"
              >
                <Link href="/dashboard">Cancel</Link>
              </Button>
            )}
            <Button
              type="submit"
              className="flex-1"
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
                (!formData.image && !imagePreview)
              }
            >
              {isSubmitting
                ? mode === 'create'
                  ? 'Creating Establishment...'
                  : 'Updating Establishment...'
                : mode === 'create'
                  ? 'Create Establishment'
                  : 'Update Establishment'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
