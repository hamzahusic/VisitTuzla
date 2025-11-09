import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const { username, email, password } = (await req.json()) as {
      username: string
      email: string
      password: string
    }

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    const client = createClient(req.headers.get('cookie') ?? '')

    const { data, error } = await client.auth.signUp({
      email,
      password,
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    const full_name = username.split(' ')

    const { data: user_data, error: user_error } = await client
      .from('users')
      .update({
        first_name: full_name[0],
        last_name: full_name[1] ?? null,
      })
      .eq('id', data.user?.id)
      .select()

    if (user_error) {
      return NextResponse.json({ error: user_error.message }, { status: 400 })
    }

    return NextResponse.json(
      { user: user_data[0] as string[] },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
