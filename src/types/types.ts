import { type UUID } from 'crypto'

export type Establishment = {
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
  images: string[]
  rating?: number
  image_url?: string 
}

export interface CommentUser {
  id: UUID
  first_name: string
  last_name: string
  img: string | null
}

export interface Comments {
  id: number
  content: string
  users: CommentUser
}
