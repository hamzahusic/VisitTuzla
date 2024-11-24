'use client'

import { useCallback } from 'react'

export const scrollPrev = (emblaApi: any) => {
  useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])
}

export const scrollNext = (emblaApi: any) => {
  useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])
}
