'use client'

import type { Establishment } from '@/types/types'
import { createClient } from '@/utils/supabase/client'
import {
  createContext,
  useContext,
  type ReactNode,
  useState,
  type Dispatch,
  type SetStateAction,
  useEffect,
} from 'react'
import { useLocationContext } from './LocationContext'
import ModalContainer from './ModalContainer'
import EstablishmentOverview from './EstablishmentOverview'
import { useTranslation } from 'react-i18next'
import RateUsModal from './RateUsModal'
import { useSession } from 'next-auth/react'

type LocationContextType = {
  establishments: Establishment[]
  filteredEstablishments: Establishment[]
  setFilteredEstablishments: Dispatch<SetStateAction<Establishment[]>>
  setEstablishments: Dispatch<SetStateAction<Establishment[]>>
  currentEstablishment: undefined | Establishment
  setCurrentEstablishment: Dispatch<SetStateAction<Establishment | undefined>>
  selectedType: string | null
  setSelectedType: Dispatch<SetStateAction<string | null>>
  averagePrice: number | string
  setAveragePrice: Dispatch<SetStateAction<number | string>>
  maxDistance: number | string
  setMaxDistance: Dispatch<SetStateAction<number | string>>
  establishmentOverview: Establishment | undefined
  setEstablishmentsOverview: Dispatch<SetStateAction<Establishment | undefined>>
  rateModalOpen: boolean
  setRateModalOpen: Dispatch<SetStateAction<boolean>>
  triggerRateUsCheck: () => Promise<void>

}

// Create the context
const EstablishmentContext = createContext<LocationContextType | undefined>(
  undefined
)

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371.0088 // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c  // Distance in kilometers
  return distance
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180)
}

// Provider component
export function EstablishmentProvider({ children }: { children: ReactNode }) {
  const [establishments, setEstablishments] = useState<Establishment[]>([])
  const [filteredEstablishments, setFilteredEstablishments] = useState<
    Establishment[]
  >([])
  const [currentEstablishment, setCurrentEstablishment] = useState<
    Establishment | undefined
  >(undefined)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [averagePrice, setAveragePrice] = useState<number | string>('')
  const [maxDistance, setMaxDistance] = useState<number | string>('')
  const { location } = useLocationContext()
  const [establishmentOverview, setEstablishmentsOverview] = useState<
    Establishment | undefined
  >(undefined)

  const [rateModalOpen, setRateModalOpen] = useState(false)

  const { data: session } = useSession()
  const { t } = useTranslation()


  const checkUserRating = async (): Promise<boolean> => {
    if (!session?.user?.id) return false

    try {
      const supabase = createClient()
      const { data } = await supabase
        .from('ratings')
        .select('id')
        .eq('user_id', session.user.id)
        .maybeSingle()

      return !!data
    } catch (err) {
      console.error('Error checking rating:', err)
      return false
    }
  }

  const triggerRateUsCheck = async () => {
    if (!session?.user?.id) {
      const guestRated = localStorage.getItem("guestRated")

      if (guestRated === "true") {
        return
      }

    setRateModalOpen(true)
    return
  }

    const alreadyRated = await checkUserRating()
    if (!alreadyRated) setRateModalOpen(true)
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchLocations = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('establishments')
          .select(
            `
            id,
            name,
            type,
            address,
            open_time,
            close_time,
            average_price,
            description,
            latitude,
            longitude,
            establishment_resources (
                type,
                content
            )
            `
          )
          .abortSignal(controller.signal)

        if (error) throw error

        const establishments = data.map((establishment) => {
          const images = establishment.establishment_resources
            .filter((resource) => resource.type === 'image')
            .map((resource) => String(resource.content))

          const ratings = establishment.establishment_resources
            .filter((resource) => resource.type === 'rating')
            .map((resource) => Number(resource.content))

          const averageRating =
            ratings.length > 0
              ? ratings.reduce((acc, rating) => acc + rating, 0) /
                ratings.length
              : 0

          return {
            id: establishment.id as number,
            type: establishment.type as string,
            name: establishment.name as string,
            address: establishment.address as string,
            open_time: establishment.open_time as string,
            close_time: establishment.close_time as string,
            average_price: establishment.average_price as number,
            description: establishment.description as string,
            latitude: establishment.latitude as number,
            longitude: establishment.longitude as number,
            images: images,
            rating: averageRating,
          }
        })

        setEstablishments(establishments)
        setFilteredEstablishments(establishments) // Initialize filtered establishments with all establishments
        console.log('Fetched')
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Error fetching establishments:', error)
        }
      }
    }

    void fetchLocations()

    return () => {
      controller.abort()
    }
  }, [])

  // Filter establishments when selectedType changes
  useEffect(() => {
    let filtered = establishments

    // Filter by selectedType
    if (selectedType) {
      filtered = filtered.filter(
        (establishment) =>
          establishment.type.toLowerCase() === selectedType.toLowerCase()
      )
    }

    // Filter by averagePrice
    if (averagePrice) {
      const price = parseFloat(averagePrice as string)
      filtered = filtered.filter(
        (establishment) => establishment.average_price <= price
      )
    }

        if (location && maxDistance && location.latitude !== undefined && location.longitude !== undefined) {
      const distanceInKilometers = Number.parseFloat(maxDistance as string)
      filtered = filtered.filter((establishment) => {
        // Make sure establishment coordinates are also defined
        if (establishment.latitude !== undefined && establishment.longitude !== undefined) {
          const distance = calculateDistance(
            location.latitude!,
            location.longitude!,
            establishment.latitude,
            establishment.longitude,
          )
          return distance <= distanceInKilometers
        }
        return false // Skip establishments with undefined coordinates
      })
    }

    setFilteredEstablishments(filtered)
  }, [selectedType, averagePrice, maxDistance, establishments, location])


  return (
    <EstablishmentContext.Provider
      value={{
        establishments,
        filteredEstablishments,
        setFilteredEstablishments,
        setEstablishments,
        currentEstablishment,
        setCurrentEstablishment,
        selectedType,
        setSelectedType,
        averagePrice,
        setAveragePrice,
        maxDistance,
        setMaxDistance,
        establishmentOverview,
        setEstablishmentsOverview,
        rateModalOpen,
        setRateModalOpen,
        triggerRateUsCheck
      }}
    >
      <ModalContainer
        modalState={!!establishmentOverview}
        closeModal={() => {
          setEstablishmentsOverview(undefined)
          void triggerRateUsCheck()  
        }}
        modalTitle={t('location.details')}
        modalIcon="/map-marker.png"
      >
        <EstablishmentOverview />
      </ModalContainer>

      {rateModalOpen && <RateUsModal closeModal={() => setRateModalOpen(false)} />}

      {children}
    </EstablishmentContext.Provider>
  )
}

// Custom hook to use the context
export function useEstablishmentContext() {
  const context = useContext(EstablishmentContext)
  if (context === undefined) {
    throw new Error(
      'useEstablishmentContext must be used within a LocationProvider'
    )
  }
  return context
}
