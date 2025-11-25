'use client'

import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, LayersControl, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import { useEstablishmentContext } from './EstablishmentsContext'
import { useLocationContext } from './LocationContext'

import type { Establishment } from '../types/types'
import ModalContainer from './ModalContainer'

const MapConsumer: React.FC<{ setMap: (map: L.Map) => void }> = ({
  setMap,
}) => {
  const map = useMap()
  useEffect(() => {
    setMap(map)
  }, [map, setMap])
  return null
}

const initializeRoutingMachine = async () => {
  if (typeof window !== 'undefined') {
    await import('leaflet-routing-machine')
    return true
  }
  return false
}

const LocationsMap: React.FC = () => {
  const {
    filteredEstablishments,
    currentEstablishment,
    setEstablishmentsOverview,
    setCurrentEstablishment,
  } = useEstablishmentContext()
  const { location } = useLocationContext()

  const [map, setMap] = useState<L.Map | null>(null)
  const routingMachineRef = useRef<L.Routing.Control | null>(null)
  const toggleControlRef = useRef<L.Control | null>(null)
  const [routingMachineLoaded, setRoutingMachineLoaded] = useState(false)
  const [refreshDirections, setRefreshDirections] = useState(0)
  const [directionsVisible, setDirectionsVisible] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const loadRoutingMachine = async () => {
      const loaded = await initializeRoutingMachine()
      setRoutingMachineLoaded(loaded)
    }
    void loadRoutingMachine()
  }, [])

  const getIcon = (type: string, rating?: number): L.DivIcon => {
    const icons: Record<string, string> = {
      bakery: '/mapPinBakery.png',
      caffe: '/mapPinCaffe.png',
      restaurant: '/mapPinRestaurant.png',
      souvenirs: '/mapPinSouvenir.png',
      airport: '/mapPinAirport.png',
      hotel: '/mapPinHotel.png',
      mall: '/mapPinMall.png',
      hospital: '/mapPinHospital.png',
    }

    const iconUrl = icons[type.toLowerCase()] ?? '/defaultPin.png'
    const displayRating = rating ? rating.toFixed(1) : ''

    return L.divIcon({
      html: `
      <div style="position: relative; display: inline-block;">
        <img 
          src="${iconUrl}" 
          style="width: 70px; height: 70px; display: block;"
        />
        ${
          displayRating
            ? `<div style="
                position: absolute;
                top: 18px;
                left: 36px;
                background: rgb(78, 100, 121);
                color: #fff;
                font-weight: bold;
                font-size: 14px;
                border-radius: 12px;
                width: 26px;
                height: 24px;
                line-height: 24px;
                text-align: center;
              ">
                ${displayRating}
              </div>`
            : ''
        }
      </div>
    `,
      iconSize: [70, 70],
      iconAnchor: [35, 70],
      popupAnchor: [0, -70],
      className: 'custom-google-pin',
    })
  }

  const addToggleButton = (map: L.Map) => {
    const ToggleControl = L.Control.extend({
      onAdd: () => {
        const button = L.DomUtil.create(
          'button',
          'leaflet-bar leaflet-control leaflet-control-custom'
        )

        button.innerHTML = '✖'
        button.title = directionsVisible
          ? 'Minimize directions'
          : 'Show directions'
        button.style.width = '30px'
        button.style.height = '30px'
        button.style.cursor = 'pointer'

        const prefersDark = window.matchMedia(
          '(prefers-color-scheme: dark)'
        ).matches
        const applyTheme = (dark: boolean) => {
          if (dark) {
            button.style.background = '#000'
            button.style.color = '#fff'
            button.style.border = '1px solid #444'
          } else {
            button.style.background = '#fff'
            button.style.color = '#000'
            button.style.border = '1px solid #ccc'
          }
        }

        applyTheme(prefersDark)

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        const themeChangeHandler = (e: MediaQueryListEvent) =>
          applyTheme(e.matches)
        mediaQuery.addEventListener('change', themeChangeHandler)

        L.DomEvent.on(button, 'click', () => {
          if (routingMachineRef.current) {
            const container = routingMachineRef.current.getContainer()
            if (container) {
              const isVisible = container.style.display !== 'none'
              container.style.display = isVisible ? 'none' : 'block'
              setDirectionsVisible(!isVisible)
              button.innerHTML = !isVisible ? '✖' : '↓'
              button.title = !isVisible
                ? 'Minimize directions'
                : 'Show directions'
            }
          }
        })

        return button
      },
    })

    const control = new ToggleControl({ position: 'topright' })
    map.addControl(control)
    toggleControlRef.current = control
  }

  const calculateDirections = () => {
    if (!map || !location || !currentEstablishment || !routingMachineLoaded)
      return

    const userLat = location.latitude ?? 0
    const userLng = location.longitude ?? 0
    const destLat = currentEstablishment.latitude
    const destLng = currentEstablishment.longitude

    // Calculate distance using Haversine formula
    const earthRadiusMeters = 6371e3 // Earth's radius in meters
    const lat1Rad = (userLat * Math.PI) / 180
    const lat2Rad = (destLat * Math.PI) / 180
    const latDiff = ((destLat - userLat) * Math.PI) / 180
    const lonDiff = ((destLng - userLng) * Math.PI) / 180

    const a =
      Math.sin(latDiff / 2) * Math.sin(latDiff / 2) +
      Math.cos(lat1Rad) *
        Math.cos(lat2Rad) *
        Math.sin(lonDiff / 2) *
        Math.sin(lonDiff / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = earthRadiusMeters * c // Distance in meters

    // If within 50 meters, show message instead of routing
    if (distance < 50) {
      setShowModal(true)
      return
    }

    if (routingMachineRef.current) {
      map.removeControl(routingMachineRef.current)
      routingMachineRef.current = null
    }

    if (toggleControlRef.current) {
      map.removeControl(toggleControlRef.current)
      toggleControlRef.current = null
    }

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer)
    })

    const createMarker = (
      i: number,
      waypoint: L.Routing.Waypoint,
      _n: number
    ) => {
      const icon =
        i === 0 ? getIcon('default') : getIcon(currentEstablishment.type)
      const title = i === 0 ? 'Your Location' : currentEstablishment.name
      const marker = L.marker(waypoint.latLng, { icon })
      marker.bindPopup(`<strong>${title}</strong>`)
      return marker
    }

    const plan = new L.Routing.Plan(
      [
        L.latLng(location.latitude ?? 0, location.longitude ?? 0),
        L.latLng(currentEstablishment.latitude, currentEstablishment.longitude),
      ],
      { createMarker, draggableWaypoints: false }
    )

    const routingControl = L.Routing.control({
      plan,
      waypoints: [
        L.latLng(location.latitude ?? 0, location.longitude ?? 0),
        L.latLng(currentEstablishment.latitude, currentEstablishment.longitude),
      ],
      lineOptions: {
        styles: [{ color: '#0000FF', weight: 5 }],
        extendToWaypoints: true,
        missingRouteTolerance: 10,
      },
      addWaypoints: false,
      show: true,
    })

    routingControl.addTo(map)
    routingMachineRef.current = routingControl

    setDirectionsVisible(true)
    addToggleButton(map)
  }

  useEffect(() => {
    if (!map) return

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer)
    })
    filteredEstablishments.forEach((loc: Establishment) => {
      L.marker([loc.latitude, loc.longitude], {
        icon: getIcon(loc.type, loc.rating),
      })
        .bindPopup(
          `<strong>${loc.name}</strong><br />${loc.type}<br/>  ${loc.rating ? `⭐ ${loc.rating.toFixed(1)}/5` : 'No rating yet'} `
        )
        .on('click', () => {
          setEstablishmentsOverview(loc)

          if (routingMachineRef.current) {
            map.removeControl(routingMachineRef.current)
            routingMachineRef.current = null
          }
          if (toggleControlRef.current) {
            map.removeControl(toggleControlRef.current)
            toggleControlRef.current = null
          }

          setDirectionsVisible(true)
          setRefreshDirections((prev) => prev + 1)
        })
        .addTo(map)
    })
  }, [map, filteredEstablishments])

  useEffect(() => {
    if (currentEstablishment && routingMachineLoaded) {
      calculateDirections()
    } else if (!currentEstablishment && map) {
      // Remove routing control if it exists
      if (routingMachineRef.current) {
        map.removeControl(routingMachineRef.current)
        routingMachineRef.current = null
      }

      // Remove toggle button if it exists
      if (toggleControlRef.current) {
        map.removeControl(toggleControlRef.current)
        toggleControlRef.current = null
      }

      // Clear all markers from the map (route markers)
      map.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
          map.removeLayer(layer)
        }
      })

      // Re-add establishment markers
      filteredEstablishments.forEach((loc: Establishment) => {
        L.marker([loc.latitude, loc.longitude], {
          icon: getIcon(loc.type, loc.rating),
        })
          .bindPopup(
            `<strong>${loc.name}</strong><br />${loc.type}<br/>  ${loc.rating ? `⭐ ${loc.rating.toFixed(1)}/5` : 'No rating yet'} `
          )
          .on('click', () => {
            setEstablishmentsOverview(loc)

            if (routingMachineRef.current) {
              map.removeControl(routingMachineRef.current)
              routingMachineRef.current = null
            }
            if (toggleControlRef.current) {
              map.removeControl(toggleControlRef.current)
              toggleControlRef.current = null
            }

            setDirectionsVisible(true)
            setRefreshDirections((prev) => prev + 1)
          })
          .addTo(map)
      })
    }
  }, [currentEstablishment, routingMachineLoaded, location, refreshDirections])

  return (
    <>
      <ModalContainer
        modalState={showModal}
        closeModal={() => {
          setCurrentEstablishment(undefined)
          setShowModal(false)
        }}
        modalTitle="Map Alert"
      >
        <div className="flex flex-col items-center gap-4 p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-600 dark:text-blue-300"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
            </svg>
          </div>

          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            You are already here
          </h2>

          <p className="max-w-xs text-sm text-gray-600 dark:text-gray-300">
            You are within 50 meters of this establishment, so driving
            directions are not necessary. You can explore the area on the map or
            close this message.
          </p>

          <div className="mt-2 flex gap-2">
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-800 dark:bg-green-900/40 dark:text-green-200">
              Nearby
            </span>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200">
              No directions needed
            </span>
          </div>
        </div>
      </ModalContainer>
      <MapContainer
        center={[44.5387, 18.6753]}
        zoom={15}
        style={{ height: '100%', width: '100%', padding: 0 }}
      >
        <MapConsumer setMap={setMap} />
        <LayersControl>
          <LayersControl.BaseLayer checked name="Map">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
        </LayersControl>
      </MapContainer>
    </>
  )
}

export default LocationsMap
