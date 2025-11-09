import { NextResponse } from 'next/server'

const AVIATIONSTACK_API_KEY = process.env.AVIATIONSTACK_API_KEY
const TUZLA_AIRPORT_IATA = 'TZL' // Tuzla International Airport IATA code

interface TimetableFlight {
  airline: {
    iataCode: string
    icaoCode: string
    name: string
  }
  arrival: {
    actualRunway: string | null
    actualTime: string | null
    baggage: string | null
    delay: string | null
    estimatedRunway: string | null
    estimatedTime: string | null
    gate: string | null
    iataCode: string
    icaoCode: string
    scheduledTime: string
    terminal: string | null
  }
  departure: {
    actualRunway: string | null
    actualTime: string | null
    baggage: string | null
    delay: string | null
    estimatedRunway: string | null
    estimatedTime: string | null
    gate: string | null
    iataCode: string
    icaoCode: string
    scheduledTime: string
    terminal: string | null
  }
  flight: {
    iataNumber: string
    icaoNumber: string
    number: string
  }
  status: string
  type: string
}

interface TimetableResponse {
  pagination: {
    limit: number
    offset: number
    count: number
    total: number
  }
  data: TimetableFlight[]
}

interface ProcessedFlight {
  id: string
  flightNumber: string
  airline: string
  city: string
  country: string
  scheduledTime: string
  estimatedTime: string
  status: string
  gate?: string
  terminal?: string
}

interface CachedFlightData {
  inbound: ProcessedFlight[]
  outbound: ProcessedFlight[]
  lastUpdated: string
  cacheTimestamp: number
}

let flightCache: CachedFlightData | null = null
const CACHE_DURATION = 12 * 60 * 60 * 1000 // 12 hours in milliseconds (2 calls per day)

function mapFlightStatus(status: string): string {
  switch (status.toLowerCase()) {
    case 'scheduled':
      return 'On Time'
    case 'active':
      return 'Boarding'
    case 'landed':
      return 'Arrived'
    case 'cancelled':
      return 'Cancelled'
    case 'incident':
      return 'Delayed'
    case 'diverted':
      return 'Delayed'
    default:
      return 'On Time'
  }
}

function formatTime(timeString: string): string {
  if (!timeString) return 'N/A'
  try {
    const date = new Date(timeString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  } catch {
    return timeString.slice(0, 5) // Fallback for HH:MM format
  }
}

export async function GET() {
  if (!AVIATIONSTACK_API_KEY) {
    return NextResponse.json(
      {
        error:
          'API key not configured. Please add AVIATIONSTACK_API_KEY to your environment variables.',
      },
      { status: 500 }
    )
  }

  const now = Date.now()
  if (flightCache && now - flightCache.cacheTimestamp < CACHE_DURATION) {
    return NextResponse.json({
      inbound: flightCache.inbound,
      outbound: flightCache.outbound,
      lastUpdated: flightCache.lastUpdated,
      cached: true,
      nextUpdate: new Date(
        flightCache.cacheTimestamp + CACHE_DURATION
      ).toISOString(),
    })
  }

  try {
    const departuresUrl = `https://api.aviationstack.com/v1/timetable?access_key=${AVIATIONSTACK_API_KEY}&iataCode=${TUZLA_AIRPORT_IATA}&type=departure`
    const arrivalsUrl = `https://api.aviationstack.com/v1/timetable?access_key=${AVIATIONSTACK_API_KEY}&iataCode=${TUZLA_AIRPORT_IATA}&type=arrival`

    const [departuresResponse, arrivalsResponse] = await Promise.all([
      fetch(departuresUrl),
      fetch(arrivalsUrl),
    ])

    if (!departuresResponse.ok || !arrivalsResponse.ok) {
      throw new Error(
        `Departures: ${departuresResponse.status}, Arrivals: ${arrivalsResponse.status}`
      )
    }

    const departuresData =
      (await departuresResponse.json()) as unknown as TimetableResponse
    const arrivalsData =
      (await arrivalsResponse.json()) as unknown as TimetableResponse

    interface ApiErrorResponse {
      error?: {
        message?: string
      }
    }

    if ((departuresData as ApiErrorResponse).error) {
      throw new Error(
        `API Error: ${(departuresData as ApiErrorResponse).error?.message ?? 'Unknown error'}`
      )
    }

    if ((arrivalsData as ApiErrorResponse).error) {
      throw new Error(
        `API Error: ${(arrivalsData as ApiErrorResponse).error?.message ?? 'Unknown error'}`
      )
    }

    const outbound: ProcessedFlight[] = (departuresData.data ?? []).map(
      (flight: TimetableFlight) => ({
        id: `${flight.flight.iataNumber}-dep`,
        flightNumber: flight.flight.iataNumber,
        airline: flight.airline.name,
        city: flight.arrival.iataCode,
        country: 'International',
        scheduledTime: formatTime(flight.departure.scheduledTime),
        estimatedTime: formatTime(
          flight.departure.estimatedTime ?? flight.departure.scheduledTime
        ),
        status: mapFlightStatus(flight.status),
        gate: flight.departure.gate ?? undefined,
        terminal: flight.departure.terminal ?? undefined,
      })
    )

    const inbound: ProcessedFlight[] = (arrivalsData.data ?? []).map(
      (flight: TimetableFlight) => ({
        id: `${flight.flight.iataNumber}-arr`,
        flightNumber: flight.flight.iataNumber,
        airline: flight.airline.name,
        city: flight.departure.iataCode,
        country: 'International',
        scheduledTime: formatTime(flight.arrival.scheduledTime),
        estimatedTime: formatTime(
          flight.arrival.estimatedTime ?? flight.arrival.scheduledTime
        ),
        status: mapFlightStatus(flight.status),
        gate: flight.arrival.gate ?? undefined,
        terminal: flight.arrival.terminal ?? undefined,
      })
    )

    const lastUpdated = new Date().toISOString()
    flightCache = {
      inbound,
      outbound,
      lastUpdated,
      cacheTimestamp: now,
    }

    return NextResponse.json({
      inbound: inbound,
      outbound: outbound,
      lastUpdated,
      cached: false,
      nextUpdate: new Date(now + CACHE_DURATION).toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: `Failed to fetch flight data: ${error instanceof Error ? error.message : 'Unknown error'}. Please check your API key and try again.`,
      },
      { status: 500 }
    )
  }
}
