import { useState, useEffect } from 'react'

export function useGeoLocation() {
  const [location, setLocation] = useState<{
    latitude?: number
    longitude?: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [permissionState, setPermissionState] = useState<string | null>(null)

  const refresh = () => {
    setLocation(null)
    setError(null)
    requestGeolocation()
  }

  const requestGeolocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setLocation({ latitude, longitude })
        setError(null)
        setPermissionState('granted')
      },
      (err) => {
        if (err.code === 1) {
          setError('permission denied')
          setPermissionState('denied')
        } else if (err.code === 2) {
          setError('position unavailable')
        } else if (err.code === 3) {
          setError('timeout')
        } else {
          setError(err.message)
        }
      },
      { enableHighAccuracy: true }
    )
  }

  useEffect(() => {
    requestGeolocation()
  }, [])

  return { location, error, permissionState, refresh }
}
