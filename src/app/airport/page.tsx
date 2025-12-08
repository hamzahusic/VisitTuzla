'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import logo from '../../assets/icons/logo.png'
import {
  Plane,
  Search,
  Clock,
  MapPin,
  RefreshCw,
  AlertCircle,
  Calendar,
  Map,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useTranslation } from 'react-i18next'
import { Languages } from '@/components/LanguageOptions'
import { signOut, useSession } from 'next-auth/react'
import LoginAndRegisterLinks from '@/components/LoginRegisterLinks'
import UserProfile from '@/components/UserProfile'

interface Flight {
  id: string
  flightNumber: string
  airline: string
  city: string
  country: string
  scheduledTime: string
  estimatedTime: string
  status:
    | 'On Time'
    | 'Delayed'
    | 'Boarding'
    | 'Departed'
    | 'Arrived'
    | 'Cancelled'
  gate?: string
  terminal?: string
}

interface FlightData {
  inbound: Flight[]
  outbound: Flight[]
  lastUpdated?: string
  cached?: boolean
  nextUpdate?: string
}

function getStatusColor(status: Flight['status']) {
  switch (status) {
    case 'On Time':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400'
    case 'Delayed':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    case 'Boarding':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
    case 'Departed':
      return 'bg-slate-100 text-slate-800 dark:bg-slate-900/20 dark:text-slate-400'
    case 'Arrived':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400'
    case 'Cancelled':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    default:
      return 'bg-slate-100 text-slate-800 dark:bg-slate-900/20 dark:text-slate-400'
  }
}

function FlightCard({ flight }: { flight: Flight }) {
  const { t } = useTranslation()

  return (
    <Card
      key={flight.id}
      className="border-gray-200 bg-white backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:border-gray-600 dark:bg-[#384856]"
    >
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
              <Plane className="h-4 w-4 rotate-180 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {flight.flightNumber}
              </h3>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                {flight.airline}
              </p>
            </div>
          </div>
          <Badge
            className={`${getStatusColor(flight.status)} px-3 py-1 font-medium`}
          >
            {t(`airport.status.${flight.status}`)}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="font-semibold text-gray-900 dark:text-white">
              {flight.city}, {flight.country}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-gray-500 dark:text-gray-400">
                  {t('airport.scheduled')}
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {flight.scheduledTime}
                </p>
              </div>
            </div>
            {flight.estimatedTime !== flight.scheduledTime && (
              <div>
                <p className="text-gray-500 dark:text-gray-400">
                  {t('airport.estimated')}
                </p>
                <p className="font-semibold text-blue-600 dark:text-blue-400">
                  {flight.estimatedTime}
                </p>
              </div>
            )}
          </div>

          {flight.gate && flight.terminal && (
            <div className="flex gap-4 border-t border-gray-200 pt-2 dark:border-gray-600">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-gray-500 dark:text-gray-400">
                  {t('airport.terminal')} {flight.terminal}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-gray-500 dark:text-gray-400">
                  {t('airport.gate')} {flight.gate}
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function AirportPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { data: session } = useSession()
  const [flights, setFlights] = useState<FlightData>({
    inbound: [],
    outbound: [],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasApiKey, setHasApiKey] = useState(false)
  const [currentDate, setCurrentDate] = useState('')

  const { t } = useTranslation()

  useEffect(() => {
    const now = new Date()

    const weekdays: Record<string, string> = {
      Monday: t('date.monday'),
      Tuesday: t('date.tuesday'),
      Wednesday: t('date.wednesday'),
      Thursday: t('date.thursday'),
      Friday: t('date.friday'),
      Saturday: t('date.saturday'),
      Sunday: t('date.sunday'),
    }

    const months: Record<string, string> = {
      January: t('date.january'),
      February: t('date.february'),
      March: t('date.march'),
      April: t('date.april'),
      May: t('date.may'),
      June: t('date.june'),
      July: t('date.july'),
      August: t('date.august'),
      September: t('date.september'),
      October: t('date.october'),
      November: t('date.november'),
      December: t('date.december'),
    }

    const weekday =
      weekdays[now.toLocaleDateString('en-US', { weekday: 'long' })]
    const month = months[now.toLocaleDateString('en-US', { month: 'long' })]
    const day = now.getDate()
    const year = now.getFullYear()

    setCurrentDate(`${weekday}, ${day}. ${month} ${year}`)
  }, [t])

  const fetchFlights = useCallback(async () => {
    setLoading(true)
    setError(null)

    console.log('Fetching')
    try {
      const response = await fetch(`/api/flights`)
      const data: unknown = await response.json()

      if (!response.ok) {
        const errorMsg =
          typeof data === 'object' && data !== null && 'error' in data
            ? (data as { error?: string }).error
            : undefined
        throw new Error(errorMsg ?? 'Failed to fetch flights')
      }

      setFlights(data as FlightData)
      setHasApiKey(true)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch flight data'
      )
      setHasApiKey(false)
      setFlights({ inbound: [], outbound: [] })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchFlights()
  }, [fetchFlights])

  const filteredFlights = useMemo(() => {
    if (!searchQuery.trim() || error !== null) return flights

    const query = searchQuery.toLowerCase()

    const filterFlights = (flightList: Flight[]) =>
      flightList.filter(
        (flight) =>
          flight.flightNumber.toLowerCase().includes(query) ||
          flight.city.toLowerCase().includes(query) ||
          flight.country.toLowerCase().includes(query) ||
          flight.airline.toLowerCase().includes(query)
      )

    return {
      inbound: filterFlights(flights.inbound),
      outbound: filterFlights(flights.outbound),
      lastUpdated: flights.lastUpdated,
      cached: flights.cached,
      nextUpdate: flights.nextUpdate,
    }
  }, [searchQuery, flights])

  return (
    <div className="min-h-screen bg-white dark:bg-[#213343] dark:text-white">
      {/* Navbar with map icon and button */}
      <nav className="relative z-30 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-600 dark:bg-[#213343]/80">
        <div className="container mx-auto flex items-center justify-between px-2 py-3 sm:px-4">
          <Link
            href="/map"
            className="flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-[#384856]"
          >
            <Image
              src={logo}
              alt="GOATZ Logo"
              width={38}
              height={38}
              className="min-w-[38px]"
            />
          </Link>

          <div className="flex items-center gap-2 min-[375px]:gap-4">
            <ThemeToggle />
            <Languages />

            {!session?.user ? (
              <LoginAndRegisterLinks />
            ) : (
              <UserProfile
                toggleDropdown={() => setIsDropdownOpen(!isDropdownOpen)}
                isDropdownOpen={isDropdownOpen}
                img={session?.user.img}
                name={
                  session?.user.first_name +
                  ' ' +
                  (session?.user.last_name ?? ' ')
                }
                email={session?.user.email ?? ''}
                signOut={signOut}
              />
            )}
            <Link href="/map" className="ml-4">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-gray-200 bg-white text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:bg-[#384856] dark:text-white dark:hover:bg-[#1e293b]"
              >
                <Map className="h-4 w-4" />
                {t('airport.map')}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/50 to-black/30" />
        <img
          src="/tuzla-international-airport.jpg"
          alt="Tuzla International Airport"
          className="h-80 w-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="mb-4 text-balance text-5xl font-bold drop-shadow-lg">
              {t('airport.title')}
            </h1>
            <p className="mb-2 text-xl opacity-90">{t('airport.subtitle')}</p>
            <div className="flex items-center justify-center gap-2 text-sm opacity-80">
              <Calendar className="h-4 w-4" />
              <span>{currentDate}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12">
        {/* Status and Controls Section */}
        <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-4">
            {!hasApiKey && !loading && (
              <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {t('airport.configureApi')}
                </span>
              </div>
            )}

            {flights.lastUpdated && hasApiKey && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
                <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="text-sm font-medium">
                  {flights.cached
                    ? t('airport.cachedData')
                    : t('airport.liveData')}{' '}
                  • {t('airport.updated')}{' '}
                  {new Date(flights.lastUpdated).toLocaleTimeString()}
                </span>
              </div>
            )}

            {flights.nextUpdate && flights.cached && (
              <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {t('airport.nextUpdate')}:{' '}
                  {new Date(flights.nextUpdate).toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>

          <Button
            onClick={fetchFlights}
            disabled={loading}
            className="bg-blue-600 text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`}
            />
            {loading ? t('airport.updating') : t('airport.refresh')}
          </Button>
        </div>

        {error && (
          <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
              <p className="font-medium text-red-800 dark:text-red-300">
                {t('airport.connectionError')}
              </p>
            </div>
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Search Section */}
        <div className="mx-auto mb-12 max-w-2xl">
          <div className="group relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400 transition-colors group-focus-within:text-blue-500 dark:text-gray-500" />
            <Input
              type="text"
              placeholder={t('airport.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 rounded-xl border-2 border-gray-200 bg-white pl-12 text-base text-gray-900 shadow-sm transition-all duration-200 placeholder:text-gray-500 hover:shadow-md focus:border-blue-500 dark:border-gray-600 dark:bg-[#384856] dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-400"
            />
          </div>
        </div>

        {/* Flight Sections */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Arrivals */}
          <div className="space-y-6">
            <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100/50 shadow-lg dark:border-blue-800 dark:from-blue-950/50 dark:to-blue-900/30">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="rounded-xl bg-blue-500 p-3 shadow-lg">
                    <Plane className="h-6 w-6 rotate-180 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-900 dark:text-blue-100">
                        {t('airport.arrivals')}
                      </span>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 px-3 py-1 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200"
                      >
                        {filteredFlights.inbound.length} {t('airport.flights')}
                      </Badge>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredFlights.inbound.length > 0 ? (
                  filteredFlights.inbound.map((flight) => (
                    <FlightCard key={flight.id} flight={flight} />
                  ))
                ) : (
                  <div className="py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                      <Plane className="h-8 w-8 rotate-180 text-blue-500" />
                    </div>
                    <p className="mb-2 text-lg font-semibold">
                      {t('airport.noArrivals')}
                    </p>
                    <p className="text-sm">
                      {!hasApiKey
                        ? t('airport.configureForLive')
                        : t('airport.noFlightsToday')}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Departures */}
          <div className="space-y-6">
            <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100/50 shadow-lg dark:border-orange-800 dark:from-orange-950/50 dark:to-orange-900/30">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="rounded-xl bg-orange-500 p-3 shadow-lg">
                    <Plane className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-orange-900 dark:text-orange-100">
                        {t('airport.departures')}
                      </span>
                      <Badge
                        variant="secondary"
                        className="bg-orange-100 px-3 py-1 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200"
                      >
                        {filteredFlights.outbound.length} {t('airport.flights')}
                      </Badge>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredFlights.outbound.length > 0 ? (
                  filteredFlights.outbound.map((flight) => (
                    <FlightCard key={flight.id} flight={flight} />
                  ))
                ) : (
                  <div className="py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                      <Plane className="h-8 w-8 text-orange-500" />
                    </div>
                    <p className="mb-2 text-lg font-semibold">
                      {t('airport.noDepartures')}
                    </p>
                    <p className="text-sm">
                      {!hasApiKey
                        ? t('airport.configureForLive')
                        : t('airport.noFlightsToday')}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
