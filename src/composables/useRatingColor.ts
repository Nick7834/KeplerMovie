import type { Film } from '@/types/film.type'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'

export function useRatingColor(movie: MaybeRefOrGetter<Film>) {
  const ratingColor = computed(() => {
    const movieData = toValue(movie)
    if ((movieData?.ratingKinopoisk || movieData.ratingImdb) >= 7) return 'text-green-500'
    else if ((movieData?.ratingKinopoisk || movieData.ratingImdb) >= 4) return 'text-yellow-500'
    else return 'text-red-500'
  })

  return { ratingColor }
}
