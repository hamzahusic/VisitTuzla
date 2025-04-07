'use client'

import { type Establishment } from '@/types/types'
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
import ModalContainer from './ModalContainer'
import EstablishmentOverview from './EstablishmentOverview'

type LocationContextType = {
  establishments: Establishment[]
  setEstablishments: Dispatch<SetStateAction<Establishment[]>>
  currentEstablishment: undefined | Establishment
  setCurrentEstablishment: Dispatch<SetStateAction<Establishment | undefined>>
  establishmentOverview: Establishment | undefined
  setEstablishmentsOverview: Dispatch<SetStateAction<Establishment | undefined>>
}

// Create the context
const EstablishmentContext = createContext<LocationContextType | undefined>(
  undefined
)

// Provider component
export function EstablishmentProvider({ children }: { children: ReactNode }) {
  const [establishments, setEstablishments] = useState<Establishment[]>([])
  const [currentEstablishment, setCurrentEstablishment] = useState<
    Establishment | undefined
  >(undefined)
  const [establishmentOverview, setEstablishmentsOverview] = useState<
    Establishment | undefined
  >(undefined)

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

  return (
    <EstablishmentContext.Provider
      value={{
        establishments,
        setEstablishments,
        currentEstablishment,
        setCurrentEstablishment,
        establishmentOverview,
        setEstablishmentsOverview,
      }}
    >
      <ModalContainer
        modalState={establishmentOverview ? true : false}
        closeModal={() => setEstablishmentsOverview(undefined)}
        modalTitle="Location Details"
        modalIcon="/map-marker.png"
      >
        <EstablishmentOverview />
      </ModalContainer>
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
