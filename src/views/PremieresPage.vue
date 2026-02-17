<script setup lang="ts">
import FilmItem from '@/components/Film/FilmItem.vue'
import { Skeleton } from '@/components/ui/skeleton'
import { useMoviesPremieres } from '@/service/getFilms'
import { computed, onMounted } from 'vue'

const { data: premieres, isLoading, error } = useMoviesPremieres('premieres')

const premieresMovies = computed(() => premieres.value?.items ?? [])

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'auto' })
})
</script>

<template>
  <h1 class="text-white text-4xl max-[768px]:text-3xl max-[500px]:text-2xl font-bold mt-10 max-[768px]:mt-7">Premieres</h1>

  <div v-if="isLoading" class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 w-full">
    <Skeleton v-for="n in 12" :key="'initial-' + n" class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]" />
  </div>

  <div v-else class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 w-full">
    <FilmItem
      v-for="film in premieresMovies"
      :key="film.kinopoiskId"
      :filmId="film.kinopoiskId"
      :title="film.nameRu"
      :image="film.posterUrlPreview"
      :rating="film.ratingKinopoisk"
      :genres="film.genres"
    />
  </div>

  <div v-if="error" class="text-white py-10 text-center">{{ error.message }}</div>
</template>
