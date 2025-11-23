'use client'

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { createClient } from "@/utils/supabase/client"
import { useTranslation } from "react-i18next"

interface RatingRow {
  id: number
  rating: number
  comment: string | null
  created_at: string
  user_id: string
}

interface RatingData {
  id: number
  rating: number
  comment: string | null
  created_at: string
  user_id: string
  user_email: string
  user_name: string
}

interface UserData {
  id: string
  first_name: string | null
  last_name: string | null
  email: string | null
}

export default function RatingsDashboard() {
  const [ratings, setRatings] = useState<RatingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { t } = useTranslation()


  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  const [count3, setCount3] = useState(0)
  const [count4, setCount4] = useState(0)
  const [count5, setCount5] = useState(0)

  const supabase = createClient()

  const fetchRatings = useCallback(async () => {
    setIsLoading(true)

    try {
      // Fetch ratings
      const { data: ratingData, error: ratingError } = await supabase
        .from("ratings")
        .select("*")
        .order("created_at", { ascending: false })
        .returns<RatingRow[]>()

      if (ratingError) throw ratingError
      if (!ratingData || ratingData.length === 0) {
        setRatings([])
        return
      }

      // Collect unique user_ids
      const userIds = Array.from(
        new Set(ratingData.map(r => r.user_id).filter(Boolean))
      )

      // Fetch users
      let usersData: UserData[] = []
      if (userIds.length > 0) {
        const { data: uData, error: usersError } = await supabase
          .from("users")
          .select("id, first_name, last_name, email")
          .in("id", userIds)
          .returns<UserData[]>()

        if (usersError) throw usersError
        usersData = uData || []
      }

      // Map ratings to users
      const mappedRatings: RatingData[] = ratingData.map(r => {
        const user = usersData.find(u => u.id === r.user_id)

        return {
          id: r.id,
          user_id: r.user_id,
          rating: r.rating,
          comment: r.comment,
          created_at: r.created_at,
          user_email: user?.email ?? "",
          user_name: `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim(),
        }
      })

      setRatings(mappedRatings)
    } catch (err) {
      console.error(err)
      alert(t("ratings.errorFetch"))
    } finally {
      setIsLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    void fetchRatings()
  }, [fetchRatings])

  // Average rating
  const averageRating = useMemo(() => {
    if (ratings.length === 0) return 0
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0)
    return sum / ratings.length
  }, [ratings])

  // Count ratings
  useEffect(() => {
    let c1 = 0,
      c2 = 0,
      c3 = 0,
      c4 = 0,
      c5 = 0

    ratings.forEach(r => {
      if (r.rating === 1) c1++
      if (r.rating === 2) c2++
      if (r.rating === 3) c3++
      if (r.rating === 4) c4++
      if (r.rating === 5) c5++
    })

    setCount1(c1)
    setCount2(c2)
    setCount3(c3)
    setCount4(c4)
    setCount5(c5)
  }, [ratings])

  return (
    <div className="container mx-auto px-4 py-5 space-y-4">
      <h1 className="text-3xl font-bold">{t("ratings.title")}</h1>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="loader"></div>
        </div>
      ) : (
        <>
          {/* Average rating */}
          <h2 className="text-l">{t("ratings.average")}</h2>
          <Card>
            <CardContent className="flex items-center gap-4 mt-5">
              <div className="text-5xl font-bold">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      averageRating >= i + 1
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <Badge variant="secondary">{ratings.length} {t("ratings.reviews")}</Badge>
            </CardContent>
          </Card>

          {/* Count per rating */}
          <h2 className="text-l">{t("ratings.countPerRating")}</h2>
          <Card>
            <CardContent className="space-y-1 mt-5">
              {[count1, count2, count3, count4, count5].map((count, i) => {
                const maxCount = Math.max(
                  count1,
                  count2,
                  count3,
                  count4,
                  count5,
                  1
                )
                const widthPercent = (count / maxCount) * 100

                return (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-15">
                      {i + 1} ★: {count}
                    </span>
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

          {/* Comments */}
          <h2 className="text-l">{t("ratings.comments")}</h2>
          <div className="grid gap-2">
            {ratings.filter(r => r.comment).map(r => (
              <Card key={r.id}>
                <CardContent className="space-y-1 mt-5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">
                      {r.user_name || r.user_email}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(r.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`mb-2 h-3 w-3 ${
                          r.rating >= i + 1
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm">{r.comment}</p>
                </CardContent>
              </Card>
            ))}

            {ratings.filter(r => r.comment).length === 0 && (
              <p className="text-gray-500">{t("ratings.noComments")}</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
