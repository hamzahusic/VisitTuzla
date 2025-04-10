"use client"

import type { Establishment } from "@/types/types"
import { createClient } from "@/utils/supabase/client"
import {
  createContext,
  useContext,
  type ReactNode,
  useState,
  type Dispatch,
  type SetStateAction,
  useEffect,
} from "react"

type LocationContextType = {
  establishments: Establishment[]
  filteredEstablishments: Establishment[]
  setEstablishments: Dispatch<SetStateAction<Establishment[]>>
  currentEstablishment: undefined | Establishment
  setCurrentEstablishment: Dispatch<SetStateAction<Establishment | undefined>>
  selectedType: string | null
  setSelectedType: Dispatch<SetStateAction<string | null>>
  averagePrice: number | string
  setAveragePrice: Dispatch<SetStateAction<number | string>>
}

// Create the context
const EstablishmentContext = createContext<LocationContextType | undefined>(undefined)

// Provider component
export function EstablishmentProvider({ children }: { children: ReactNode }) {
  const [establishments, setEstablishments] = useState<Establishment[]>([])
  const [filteredEstablishments, setFilteredEstablishments] = useState<Establishment[]>([])
  const [currentEstablishment, setCurrentEstablishment] = useState<Establishment | undefined>(undefined)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [averagePrice, setAveragePrice] = useState<number | string>('') 


  useEffect(() => {
    const controller = new AbortController()

    const fetchLocations = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("establishments")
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
            `,
          )
          .abortSignal(controller.signal)

        if (error) throw error

        const establishments = data.map((establishment) => {
          const images = establishment.establishment_resources
            .filter((resource) => resource.type === "image")
            .map((resource) => String(resource.content))

          const ratings = establishment.establishment_resources
            .filter((resource) => resource.type === "rating")
            .map((resource) => Number(resource.content))

          const averageRating =
            ratings.length > 0 ? ratings.reduce((acc, rating) => acc + rating, 0) / ratings.length : 0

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
        console.log("Fetched")
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error fetching establishments:", error)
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
        (establishment) => establishment.type.toLowerCase() === selectedType.toLowerCase(),
      )
    }

    // Filter by averagePrice
    if (averagePrice) {
      const price = parseFloat(averagePrice as string)
      filtered = filtered.filter((establishment) => establishment.average_price <= price)
    }

    setFilteredEstablishments(filtered)
  }, [selectedType, averagePrice, establishments])

  return (
    <EstablishmentContext.Provider
      value={{
        establishments,
        filteredEstablishments,
        setEstablishments,
        currentEstablishment,
        setCurrentEstablishment,
        selectedType,
        setSelectedType,
        averagePrice,
        setAveragePrice,
      }}
    >
      {children}
    </EstablishmentContext.Provider>
  )
}

// Custom hook to use the context
export function useEstablishmentContext() {
  const context = useContext(EstablishmentContext)
  if (context === undefined) {
    throw new Error("useEstablishmentContext must be used within a LocationProvider")
  }
  return context
}
