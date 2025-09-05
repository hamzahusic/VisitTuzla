import { type NextRequest, NextResponse } from 'next/server'

const AVIATIONSTACK_API_KEY = process.env.AVIATIONSTACK_API_KEY
const TUZLA_AIRPORT_IATA = 'TZL' // Tuzla International Airport IATA code

interface CodesharedInfo {
  airline_name: string
  airline_iata: string
  airline_icao: string
  flight_number: string
  flight_iata: string
  flight_icao: string
}

interface LiveInfo {
  updated: string
  latitude: number
  longitude: number
  altitude: number
  direction: number
  speed_horizontal: number
  speed_vertical: number
  is_ground: boolean
}

interface AviationstackFlight {
  flight_date: string
  flight_status: string
  departure: {
    airport: string
    timezone: string
    iata: string
    icao: string
    terminal: string | null
    gate: string | null
    delay: number | null
    scheduled: string
    estimated: string
    actual: string | null
    estimated_runway: string | null
    actual_runway: string | null
  }
  arrival: {
    airport: string
    timezone: string
    iata: string
    icao: string
    terminal: string | null
    gate: string | null
    baggage: string | null
    delay: number | null
    scheduled: string
    estimated: string
    actual: string | null
    estimated_runway: string | null
    actual_runway: string | null
  }
  airline: {
    name: string
    iata: string
    icao: string
  }
  flight: {
    number: string
    iata: string
    icao: string
    codeshared: CodesharedInfo | null
  }
  aircraft: {
    registration: string | null
    iata: string | null
    icao: string | null
    icao24: string | null
  }
  live: LiveInfo | null
}

interface AviationstackError {
  code: string
  message: string
  type: string
}

interface AviationstackResponse {
  error?: AviationstackError
  pagination: {
    limit: number
    offset: number
    count: number
    total: number
  }
  data: AviationstackFlight[]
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

function formatTime(dateTimeString: string): string {
  if (!dateTimeString) return 'N/A'
  const date = new Date(dateTimeString)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export async function GET(request: NextRequest) {
  if (!AVIATIONSTACK_API_KEY) {
    return NextResponse.json(
      {
        error:
          'API key not configured. Please add AVIATIONSTACK_API_KEY to your environment variables.',
      },
      { status: 500 }
    )
  }

  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') ?? ''

  try {
    // Fetch departures (outbound flights from Tuzla)
    const departuresUrl = `https://api.aviationstack.com/v1/flights?access_key=${AVIATIONSTACK_API_KEY}&dep_iata=${TUZLA_AIRPORT_IATA}`

    // Fetch arrivals (inbound flights to Tuzla)
    const arrivalsUrl = `https://api.aviationstack.com/v1/flights?access_key=${AVIATIONSTACK_API_KEY}&arr_iata=${TUZLA_AIRPORT_IATA}`

    const [departuresResponse, arrivalsResponse] = await Promise.all([
      fetch(departuresUrl),
      fetch(arrivalsUrl),
    ])

    if (!departuresResponse.ok || !arrivalsResponse.ok) {
      const depError = !departuresResponse.ok
        ? await departuresResponse.text()
        : null
      const arrError = !arrivalsResponse.ok
        ? await arrivalsResponse.text()
        : null
      console.error('[v0] Departures error:', depError)
      console.error('[v0] Arrivals error:', arrError)
      throw new Error(
        `Failed to fetch flight data. Departures: ${departuresResponse.status}, Arrivals: ${arrivalsResponse.status}`
      )
    }

    const departuresData =
      (await departuresResponse.json()) as AviationstackResponse
    const arrivalsData =
      (await arrivalsResponse.json()) as AviationstackResponse

    if (departuresData.error) {
      console.error('[v0] Departures API error:', departuresData.error)
      throw new Error(
        `API Error: ${departuresData.error.message ?? 'Unknown error'}`
      )
    }

    if (arrivalsData.error) {
      console.error('[v0] Arrivals API error:', arrivalsData.error)
      throw new Error(
        `API Error: ${arrivalsData.error.message ?? 'Unknown error'}`
      )
    }

    // Process outbound flights
    const outbound = (departuresData.data ?? []).map(
      (flight: AviationstackFlight): ProcessedFlight => ({
        id: `${flight.flight.iata}-${flight.flight_date}-dep`,
        flightNumber: flight.flight.iata,
        airline: flight.airline.name,
        city: flight.arrival.airport.split(' ')[0] ?? 'Unknown',
        country: 'International', // API doesn't always provide country info
        scheduledTime: formatTime(flight.departure.scheduled),
        estimatedTime: formatTime(
          flight.departure.estimated ?? flight.departure.scheduled
        ),
        status: mapFlightStatus(flight.flight_status),
        gate: flight.departure.gate ?? undefined,
        terminal: flight.departure.terminal ?? undefined,
      })
    )

    // Process inbound flights
    const inbound = (arrivalsData.data ?? []).map(
      (flight: AviationstackFlight): ProcessedFlight => ({
        id: `${flight.flight.iata}-${flight.flight_date}-arr`,
        flightNumber: flight.flight.iata,
        airline: flight.airline.name,
        city: flight.departure.airport.split(' ')[0] ?? 'Unknown',
        country: 'International',
        scheduledTime: formatTime(flight.arrival.scheduled),
        estimatedTime: formatTime(
          flight.arrival.estimated ?? flight.arrival.scheduled
        ),
        status: mapFlightStatus(flight.flight_status),
        gate: flight.arrival.gate ?? undefined,
        terminal: flight.arrival.terminal ?? undefined,
      })
    )

    // Apply search filter if provided
    const filterFlights = (flights: ProcessedFlight[]): ProcessedFlight[] => {
      if (!search) return flights
      const query = search.toLowerCase()
      return flights.filter(
        (flight) =>
          flight.flightNumber.toLowerCase().includes(query) ||
          flight.city.toLowerCase().includes(query) ||
          flight.airline.toLowerCase().includes(query)
      )
    }

    return NextResponse.json({
      inbound: filterFlights(inbound),
      outbound: filterFlights(outbound),
      lastUpdated: new Date().toISOString(),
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
