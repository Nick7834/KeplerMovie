import type { Film } from "@/types/film.type"
import { computed, toValue, type MaybeRefOrGetter } from "vue"

export function useFormattedLength(movie: MaybeRefOrGetter<Film>) {
  const formattedLength = computed(() => {
    const movieData = toValue(movie)
    if (!movieData?.filmLength) return null
    const hours = Math.floor(movieData.filmLength / 60)
    const mins = movieData.filmLength % 60
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`
  })

  return { formattedLength }
}

