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
  rating: number
}

export interface CommentUser {
  first_name: string
  last_name: string
  img: string | null
}

export interface Comments {
  id: number
  content: string
  users: CommentUser
}
