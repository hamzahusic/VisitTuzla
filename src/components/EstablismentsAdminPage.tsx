'use client'

import { useState, useMemo } from 'react'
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

// Mock data for establishments
const mockEstablishments = [
  {
    id: 1,
    name: 'The Coffee Corner',
    type: 'Coffee Shop',
    address: '123 Main St, Downtown',
    open_time: '07:00',
    close_time: '19:00',
    average_price: 12.5,
    description: 'Cozy coffee shop with artisanal brews and fresh pastries',
    latitude: 40.7128,
    longitude: -74.006,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 2,
    name: 'Bella Vista Restaurant',
    type: 'Italian Restaurant',
    address: '456 Oak Ave, Little Italy',
    open_time: '17:00',
    close_time: '23:00',
    average_price: 45.0,
    description: 'Authentic Italian cuisine with a modern twist',
    latitude: 40.7589,
    longitude: -73.9851,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 3,
    name: 'Green Garden Bistro',
    type: 'Vegetarian Restaurant',
    address: '789 Pine St, Garden District',
    open_time: '11:00',
    close_time: '22:00',
    average_price: 28.75,
    description: 'Farm-to-table vegetarian dishes in a garden setting',
    latitude: 40.7505,
    longitude: -73.9934,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 4,
    name: 'Sunset Bar & Grill',
    type: 'Bar & Grill',
    address: '321 Beach Blvd, Waterfront',
    open_time: '16:00',
    close_time: '02:00',
    average_price: 35.0,
    description: 'Waterfront dining with stunning sunset views',
    latitude: 40.7282,
    longitude: -74.0776,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 5,
    name: 'Tokyo Ramen House',
    type: 'Japanese Restaurant',
    address: '654 Elm St, Japan Town',
    open_time: '12:00',
    close_time: '21:00',
    average_price: 18.5,
    description: 'Authentic ramen and Japanese comfort food',
    latitude: 40.7614,
    longitude: -73.9776,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 6,
    name: 'The Book Nook Cafe',
    type: 'Bookstore Cafe',
    address: '987 Library Lane, Arts District',
    open_time: '08:00',
    close_time: '20:00',
    average_price: 15.25,
    description: 'Quiet cafe surrounded by books and literary charm',
    latitude: 40.7505,
    longitude: -73.9857,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
  {
    id: 7,
    name: 'Spice Route Indian',
    type: 'Indian Restaurant',
    address: '147 Curry St, Spice Quarter',
    open_time: '17:30',
    close_time: '22:30',
    average_price: 32.0,
    description:
      'Traditional Indian spices and flavors from across the subcontinent',
    latitude: 40.7282,
    longitude: -73.9942,
    image:
      'https://bnrguqmlfoaalfgqkucx.supabase.co/storage/v1/object/public/images/establishment_images/cafe_pauza.jpg',
  },
]

const ITEMS_PER_PAGE = 5

export function EstablishmentsAdminPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // Filter establishments based on search term
  const filteredEstablishments = useMemo(() => {
    return mockEstablishments.filter((establishment) =>
      establishment.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm])

  // Calculate pagination
  const totalPages = Math.ceil(filteredEstablishments.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentEstablishments = filteredEstablishments.slice(
    startIndex,
    endIndex
  )

  // Reset to first page when search changes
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

  const handleDelete = (id: number, name: string) => {
    console.log(`Deleting establishment ${id}: ${name}`)
    // TODO: Implement actual delete functionality
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Establishments</h1>
        <p className="text-muted-foreground">
          Discover amazing places in your area
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
        <Input
          placeholder="Search establishments by name..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Results Info */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {currentEstablishments.length} of{' '}
          {filteredEstablishments.length} establishments
          {searchTerm && ` for "${searchTerm}"`}
        </p>
      </div>

      {/* Establishments Grid */}
      {currentEstablishments.length > 0 ? (
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentEstablishments.map((establishment) => (
            <Card
              key={establishment.id}
              className="overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={establishment.image || '/placeholder.svg'}
                  alt={establishment.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute right-2 top-2 flex gap-1">
                  <Link href={`/dashboard/update/${establishment.id}`}>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </Link>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete Establishment
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete &quot;
                          {establishment.name}&quot;? This action cannot be
                          undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            handleDelete(establishment.id, establishment.name)
                          }
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg leading-tight">
                    {establishment.name}
                  </CardTitle>
                  <Badge variant="secondary" className="shrink-0">
                    {establishment.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {establishment.description}
                </p>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="truncate">{establishment.address}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>
                    {formatTime(establishment.open_time)} -{' '}
                    {formatTime(establishment.close_time)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium">
                  <DollarSign className="h-4 w-4 shrink-0" />
                  <span>Avg. ${establishment.average_price.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">
            No establishments found matching your search.
          </p>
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
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="w-10"
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
