'use client';

import React, { useRef, useEffect, useState } from 'react';
import L from 'leaflet';
//import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

//const L = typeof window !== 'undefined' ? require('leaflet') : null;

import 'leaflet-routing-machine';

import { MapContainer, TileLayer, Marker, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import { createClient } from '@/utils/supabase/client.ts';
import { Popup } from 'react-leaflet';

type Establishment = {
  id: number;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
};

const LocationsMap = () => {
  const [establishments, setLocations] = useState<Establishment[]>([]);
  const [map, setMap] = useState<L.Map | null>(null);
  const [routingMachine, setRoutingMachine] = useState<L.Routing.Control | null>(null);

  const getIcon = (type: string) => {
    const icons: Record<string, string> = {
      bakery: 'mapPinBakery.png',
      cafe: 'mapPinCaffe.png',
      restaurant: 'mapPinRestaurant.png',
    };
    
    return L.icon({
      iconUrl: icons[type.toLowerCase()] ?? 'defaultPin.png',
      iconSize: [150, 150],
      iconAnchor: [25, 50],
      popupAnchor: [0, -50],
    });
  };

  const fetchLocations = async () => {
    const supabase = createClient();
    const { data, error } = await supabase.from('establishments').select('*');

    if (error) {
      console.error('Greška pri preuzimanju lokacija:', error);
      return;
    }

    setLocations(data);
  };

useEffect(() => {
  void fetchLocations();
}, []);



useEffect(() => {
  if (!map || establishments.length < 2) return;

  if (routingMachine) {
    map.removeControl(routingMachine);
    setRoutingMachine(null);
  }

  const routingControl = L.Routing.control({
    waypoints: establishments.map(loc => L.latLng(loc.latitude, loc.longitude)),
    lineOptions: { 
      styles: [{ color: '#757de8', weight: 5 }], 
      extendToWaypoints: true,
      missingRouteTolerance: 10 
    },
    addWaypoints: false, 
    show: false 
  });

  routingControl.addTo(map);
  setRoutingMachine(routingControl);

  establishments.forEach(loc => {
    L.marker([loc.latitude, loc.longitude], { icon: getIcon(loc.type) }).addTo(map);
  });

}, [map, establishments]);


const updateRoute = () => {
  if (routingMachine && establishments.length >= 2) {
    routingMachine.setWaypoints(establishments.map(loc => L.latLng(loc.latitude, loc.longitude)));
  }
};

const mapRef = useRef<L.Map | null>(null);

  return (
    <>
      <MapContainer
        center={[44.533, 18.667]}
        zoom={13}
        style={{ height: '100vh', width: '100%' }}
        whenReady={() => {
          if (mapRef.current) return; 
          mapRef.current = map; 
          setMap(mapRef.current);
  }}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Mapa">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        {establishments.map(loc => (
          <Marker key={loc.id} position={[loc.latitude, loc.longitude]} icon={getIcon(loc.type)}>
            <Popup>
              <strong>{loc.name}</strong>
              <br />
              {loc.type}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
};

export default LocationsMap;



/*import Image from 'next/image'
import MapImage from '../assets/Map.png'
const LocationsMap = () => {
  return (
    <div className="ml-0 mt-0 h-screen overflow-hidden rounded-none object-cover sm:mt-5 md:ml-3 md:max-h-[900px] md:max-w-[680px] md:rounded-[20px] lg:ml-4 xl:ml-0 xl:mt-0">
      <Image
        src={MapImage}
        width={undefined}
        height={undefined}
        alt="Image of map"
        className="h-full w-full object-cover"
      />
    </div>
  )
}

export default LocationsMap
*/