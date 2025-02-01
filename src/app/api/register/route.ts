import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    // Process the data...
    return NextResponse.json(
      { message: 'User registered successfully' },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
