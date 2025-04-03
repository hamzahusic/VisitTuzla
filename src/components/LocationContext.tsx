'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { useGeoLocation } from '@/utils/useGeolocations'

// Define the context type
type LocationContextType = ReturnType<typeof useGeoLocation>

// Create the context
const LocationContext = createContext<LocationContextType | undefined>(
  undefined
)

// Provider component
export function LocationProvider({ children }: { children: ReactNode }) {
  const locationData = useGeoLocation()

  return (
    <LocationContext.Provider value={locationData}>
      {children}
    </LocationContext.Provider>
  )
}

// Custom hook to use the context
export function useLocationContext() {
  const context = useContext(LocationContext)
  if (context === undefined) {
    throw new Error('useLocationContext must be used within a LocationProvider')
  }
  return context
}
