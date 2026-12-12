export type Review = {
  author_name: string
  rating: number
  relative_time_description: string
  text: string
}

export type ReviewsPayload = {
  origin?: string
  google_maps_url?: string
  rating: number | null
  user_ratings_total: number | null
  reviews: Review[]
  error?: string
}

export async function fetchReviews(): Promise<ReviewsPayload> {
  try {
    const res = await fetch('/api/reviews')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = (await res.json()) as ReviewsPayload
    if (data.reviews?.length) return data
    throw new Error(data.error || 'empty')
  } catch {
    const fallback = await fetch('/reviews-fallback.json')
    return (await fallback.json()) as ReviewsPayload
  }
}
