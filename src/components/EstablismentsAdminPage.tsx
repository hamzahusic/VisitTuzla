'use client'

import { useState, useMemo, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import Link from 'next/link'
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
} from 'lucide-react'
import { type Establishment } from '@/types/types'
import { createClient } from '@/utils/supabase/client'
import { useTranslation } from 'react-i18next'
import { useTranslatedDescription } from '@/hooks/useTranslatedDescription'

const ITEMS_PER_PAGE = 6


const EstablishmentCard = ({
  establishment,
  handleDelete,
  formatTime,
}: {
  establishment: Establishment
  handleDelete: (id: number, name: string) => void
  formatTime: (time: string) => string
}) => {
  const { t } = useTranslation()
  const translatedDescription = useTranslatedDescription(establishment) 

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={establishment.images[0] ?? ''}
          alt={establishment.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute right-2 top-2 flex gap-1">
          <Link href={`/dashboard/update/${establishment.id}`}>
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Pencil className="h-4 w-4" />
            </Button>
          </Link>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="sm" variant="destructive" className="h-8 w-8 p-0">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('admin.delete_establishment')}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t('admin.delete_confirmation', { name: establishment.name })}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t('admin.cancel')}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => handleDelete(establishment.id, establishment.name)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {t('admin.delete')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight">{establishment.name}</CardTitle>
          <Badge variant="secondary" className="shrink-0">
            {establishment.type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {translatedDescription || establishment.description}
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="truncate">{establishment.address}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4 shrink-0" />
          <span>
            {formatTime(establishment.open_time)} - {formatTime(establishment.close_time)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <DollarSign className="h-4 w-4 shrink-0" />
          <span>
            {t('admin.average_price')}: ${establishment.average_price?.toFixed(2) ?? ''}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function EstablishmentsAdminPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [establishments, setEstablishments] = useState<Establishment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()
  const { t } = useTranslation()

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':')
    const hour = Number.parseInt(hours ?? '0')
    const am_pm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${am_pm}`
  }

  const handleDelete = async (id: number, name: string) => {
    if (!id || !name) return
    setIsLoading(true)
    try {
      const { error } = await supabase.from('establishments').delete().eq('id', id)
      if (error) throw error
      setEstablishments((prev) => prev.filter((est) => est.id !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete establishment. Please try again later.')
    }
    setIsLoading(false)
  }

  useEffect(() => {
    const getEstablishments = async () => {
      setIsLoading(true)
      try {
        const { data, error } = await supabase.from('establishments').select(`
          id,
          name,
          type,
          address,
          open_time,
          close_time,
          average_price,
          description,
          description_bs,
          description_de,
          latitude,
          longitude,
          establishment_resources (
            type,
            content
          )
        `)
        if (error) throw error
           const formatted: Establishment[] = data.map((est) => ({
          id: est.id as number,
          name: est.name as string,
          type: est.type as string,
          address: est.address as string,
          open_time: est.open_time as string,
          close_time: est.close_time as string,
          average_price: est.average_price as number,
          description: est.description as string,
          description_bs: est.description_bs as string ?? '',
          description_de: est.description_de as string ?? '',
          latitude: est.latitude as number,
          longitude: est.longitude as number,
          images: est.establishment_resources
            .filter((r) => r.type === 'image')
            .map((r) => String(r.content)),
        }))

        setEstablishments(formatted)
      } catch (err) {
        console.error(err)
        alert('Failed to fetch establishments.')
      }
      setIsLoading(false)
    }
    void getEstablishments()
  }, [supabase])

  const filteredEstablishments = useMemo(
    () =>
      establishments.filter((est) =>
        est.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm, establishments]
  )

  const totalPages = Math.ceil(filteredEstablishments.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentEstablishments = filteredEstablishments.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">{t('admin.establishments')}</h1>
        <p className="text-muted-foreground">{t('admin.discover_places')}</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
        <Input
          placeholder={t('admin.search_placeholder')}
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex h-48 w-full items-center justify-center">
          <div className="loader"></div>
        </div>
      )}

      {/* Grid */}
      {currentEstablishments.length > 0 && !isLoading && (
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentEstablishments.map((est) => (
            <EstablishmentCard
              key={est.id}
              establishment={est}
              handleDelete={handleDelete}
              formatTime={formatTime}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" /> {t('admin.previous')}
          </Button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={`w-10 ${
                  currentPage === page
                    ? 'font-semibold dark:bg-white dark:text-[#141e2b]'
                    : 'dark:text-white'
                }`}
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            {t('admin.next')} <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
