import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

interface Establishment {
  id: number
  name: string
  type: string
  address: string
  open_time: string
  close_time: string
  average_price: number
  description: string
  latitude: number
  longitude: number
}

interface EstablishmentResource {
  type: string
  content: string
  location_id: number
  user_id: string | null
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const client = createClient(req.headers.get('cookie') ?? '')

    const {
      data: { user },
      error: userError,
    } = await client.auth.getUser()
    if (userError) console.warn('Cannot get user:', userError.message)

    const insertData: Omit<Establishment, 'id'> = {
      name: '',
      type: '',
      address: '',
      open_time: '',
      close_time: '',
      average_price: 0,
      description: '',
      latitude: 0,
      longitude: 0,
    }

    ;(Object.keys(insertData) as (keyof typeof insertData)[]).forEach((key) => {
      const value = formData.get(key)
      if (value !== null) {
        if (['average_price', 'latitude', 'longitude'].includes(key)) {
          insertData[key] = Number(value) as never
        } else {
          insertData[key] = String(value) as never
        }
      }
    })

    const { data, error } = await client
      .from('establishments')
      .insert([insertData])
      .select()
    if (error)
      if (
        error.message ==
        'duplicate key value violates unique constraint "unique_name_address"'
      )
        return NextResponse.json(
          {
            error:
              'An establishment with the same name and address already exists.',
          },
          { status: 400 }
        )
      else
        return NextResponse.json(
          { error: 'Establishment creation failed' },
          { status: 400 }
        )
    if (!data?.[0])
      return NextResponse.json({ error: 'No data returned' }, { status: 500 })

    const establishment: Establishment = data[0] as Establishment

    const image = formData.get('image') as File | null
    if (image) {
      const arrayBuffer = await image.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const filePath = `images/establishment_images/${Date.now()}-${image.name}`

      const { error: uploadError } = await client.storage
        .from('images')
        .upload(filePath, buffer, { contentType: image.type })
      if (uploadError)
        return NextResponse.json(
          { error: uploadError.message },
          { status: 400 }
        )

      const { data: publicUrlData } = client.storage
        .from('images')
        .getPublicUrl(filePath)

      const resourceInsert: EstablishmentResource = {
        type: 'image',
        content: publicUrlData.publicUrl,
        location_id: establishment.id,
        user_id: user?.id ?? null,
      }

      const { error: resourceError } = await client
        .from('establishment_resources')
        .insert([resourceInsert])
      if (resourceError)
        return NextResponse.json(
          { error: resourceError.message },
          { status: 400 }
        )
    }

    return NextResponse.json(establishment, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
