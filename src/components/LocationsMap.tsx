'use client'

import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, LayersControl, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import { useEstablishmentContext } from './EstablishmentsContext'
import { useLocationContext } from './LocationContext'

import { type Establishment } from '../types/types'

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
  const { filteredEstablishments, currentEstablishment, selectedType, establishments, setEstablishmentsOverview  } = useEstablishmentContext()
  const { location } = useLocationContext()

  const [map, setMap] = useState<L.Map | null>(null)
  const routingMachineRef = useRef<L.Routing.Control | null>(null)
  const [routingMachineLoaded, setRoutingMachineLoaded] = useState(false)

  // Load routing machine on component mount
  useEffect(() => {
    const loadRoutingMachine = async () => {
      const loaded = await initializeRoutingMachine()
      setRoutingMachineLoaded(loaded)
    }
    void loadRoutingMachine()
  }, [])

  const getIcon = (type: string): L.Icon => {
    const icons: Record<string, string> = {
      bakery: '/mapPinBakery.png',
      caffe: '/mapPinCaffe.png',
      restaurant: '/mapPinRestaurant.png',
    }

    return L.icon({
      iconUrl: icons[type.toLowerCase()] ?? '/defaultPin.png',
      iconSize: [150, 150], // Reduced size to be more reasonable
      iconAnchor: [20, 40], // Adjusted to center the icon appropriately
      popupAnchor: [0, 0],
    })
  }

  const calculateDirections = (isVisible: boolean): void => {
    if (!map || !location || !currentEstablishment || !routingMachineLoaded)
      return

    if (routingMachineRef.current) {
      map.removeControl(routingMachineRef.current)
      routingMachineRef.current = null
    }

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer)
      }
    })

    const createMarker = (
      i: number,
      waypoint: L.Routing.Waypoint,
      n: number
    ) => {
      // i is the waypoint index (0 = start, 1 = end for a simple route)
      const icon =
        i === 0 ? getIcon('default') : getIcon(currentEstablishment.type)
      const title = i === 0 ? 'Your Location' : currentEstablishment.name

      const marker = L.marker(waypoint.latLng, { icon })
      marker.bindPopup(`<strong>${title}</strong>`)

      return marker
    }

    const plan = new L.Routing.Plan(
      [
        L.latLng(location?.latitude ?? 0, location?.longitude ?? 0),
        L.latLng(
          currentEstablishment?.latitude ?? 0,
          currentEstablishment?.longitude ?? 0
        ),
      ],
      {
        createMarker,
        draggableWaypoints: false,
        addWaypoints: isVisible,
      }
    )

    const routingControl = L.Routing.control({
      plan,
      waypoints: [
        L.latLng(location?.latitude ?? 0, location?.longitude ?? 0),
        L.latLng(
          currentEstablishment?.latitude ?? 0,
          currentEstablishment?.longitude ?? 0
        ),
      ],
      lineOptions: {
        styles: [{ color: '#0000FF', weight: 5 }],
        extendToWaypoints: true,
        missingRouteTolerance: 10,
      },
      addWaypoints: isVisible,
      show: isVisible,
    })

    routingControl.addTo(map)
    routingMachineRef.current = routingControl
  }

  useEffect(() => {
    if (!map) return

    console.log('FILTERED:', filteredEstablishments)

    if (routingMachineRef.current) {
      // Ako postoji ruta, ukloni je sa mape
      map?.removeControl(routingMachineRef.current)
      routingMachineRef.current = null
    }

    // Očisti sve markere na mapi
    map?.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map?.removeLayer(layer)
      }
   })
    
    //map.eachLayer((layer) => {
    //  if (layer instanceof L.Marker) {
    //    map.removeLayer(layer)
    //  }
    //})

    //if (filteredEstablishments.length === 0) {
    //  return
    //}
    

    //Uncommnet if you don't want to show locations pins when it is not selected type
    //if (!selectedType) return


    filteredEstablishments.forEach((loc: Establishment) => {
      L.marker([loc.latitude, loc.longitude], {
        icon: getIcon(loc.type),
      })
        .bindPopup(`<strong>${loc.name}</strong><br />${loc.type}`)
        .on('click', () => {
          setEstablishmentsOverview(loc)
        })
        .addTo(map)
    })
  }, [map, filteredEstablishments, currentEstablishment])

  useEffect(() => {
    if (currentEstablishment && routingMachineLoaded) {
      calculateDirections(true)
    }
  }, [currentEstablishment, routingMachineLoaded, location])

  return (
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
  )
}

export default LocationsMap
