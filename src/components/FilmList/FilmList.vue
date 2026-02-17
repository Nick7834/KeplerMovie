<script setup lang="ts">
import FilmItem from '@/components/Film/FilmItem.vue'
import { Skeleton } from '@/components/ui/skeleton'
import { useMoviesInfinite } from '@/service/getFilms'
import { useInfiniteScroll } from '@vueuse/core'
import { computed } from 'vue'

const { category } = defineProps<{
  category: string
}>()

const {
  data: topAll,
  isLoading,
  error,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useMoviesInfinite(category)

const topAllMovies = computed(() => topAll.value?.pages.flatMap((page) => page.items) ?? [])

useInfiniteScroll(
  window,
  () => {
    if (hasNextPage.value && !isFetchingNextPage.value) {
      fetchNextPage()
    }
  },
  { distance: 300 },
)
</script>

<template>
  <div v-if="isLoading" class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 w-full">
    <Skeleton v-for="n in 12" :key="'initial-' + n" class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]" />
  </div>

  <div v-else class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 max-[768px]:gap-3 w-full">
    <FilmItem
      v-for="film in topAllMovies"
      :key="film.kinopoiskId"
      :filmId="film.kinopoiskId"
      :title="film.nameRu"
      :image="film.posterUrlPreview"
      :rating="film.ratingKinopoisk"
      :genres="film.genres"
    />

    <template v-if="isFetchingNextPage">
      <Skeleton v-for="n in 12" :key="'next-' + n" class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]" />
    </template>
  </div>

  <div v-if="error" class="text-white py-10 text-center">{{ error.message }}</div>
</template>

<style scoped></style>
