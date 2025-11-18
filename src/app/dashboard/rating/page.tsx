'use client'

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

interface RatingData {
  id: number
  rating: number | null
  created_at: string
}

export default function RatingsDashboard() {
  const [ratings, setRatings] = useState<RatingData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Count state-ovi za svaku ocjenu
  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  const [count3, setCount3] = useState(0)
  const [count4, setCount4] = useState(0)
  const [count5, setCount5] = useState(0)

  const supabase = createClient()

  const fetchRatings = useCallback(async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from("ratings")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setRatings(data || [])
    } catch (err) {
      console.error(err)
      alert("Failed to fetch ratings")
    } finally {
      setIsLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    void fetchRatings()
  }, [fetchRatings])

  // Calculate average rating
  const averageRating = useMemo(() => {
    const validRatings = ratings.filter(r => typeof r.rating === 'number')
    if (validRatings.length === 0) return 0
    const sum = validRatings.reduce((acc, r) => acc + (r.rating ?? 0), 0)
    return sum / validRatings.length
  }, [ratings])

  // Izbrojimo ocjene po vrijednostima
  useEffect(() => {
    let c1 = 0, c2 = 0, c3 = 0, c4 = 0, c5 = 0
    ratings.forEach(r => {
      switch(r.rating) {
        case 1: c1++; break
        case 2: c2++; break
        case 3: c3++; break
        case 4: c4++; break
        case 5: c5++; break
      }
    })
    setCount1(c1)
    setCount2(c2)
    setCount3(c3)
    setCount4(c4)
    setCount5(c5)
  }, [ratings])

  return (
    <div className="container mx-auto px-4 py-5 space-y-4">
      <h1 className="text-3xl font-bold">Ratings Dashboard</h1>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="loader"></div>
        </div>
      ) : (
        <>
          <h2 className="text-l">Average Rating</h2>

          <Card>
            <CardContent className="flex items-center gap-4 mt-5">
              <div className="text-5xl font-bold">{averageRating.toFixed(1)}</div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      averageRating >= i + 1 ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <Badge variant="secondary">{ratings.length} reviews</Badge>
            </CardContent>
          </Card>
             
          <h2 className="text-l">Count per rating</h2>

          <Card>
            <CardContent className="space-y-1 mt-5">
              {[count1, count2, count3, count4, count5].map((count, i) => {
                const maxCount = Math.max(count1, count2, count3, count4, count5, 1)
                const widthPercent = (count / maxCount) * 100
                return (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-15">{i + 1} ★: {count}</span>
                    <div className="flex-1 h-4 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
                      <div
                        className="h-4 bg-yellow-400 rounded"
                        style={{ width: `${widthPercent}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
