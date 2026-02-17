<script setup lang="ts">
import SlidersMovie from '../SlidersMovie.vue'
import { useMoviesPremieres } from '../../service/getFilms'
import { computed } from 'vue'

const { data: premieres, isLoading, error } = useMoviesPremieres('premieres')
const {
  data: popularMovies,
  isLoading: isLoadingSeries,
  error: errorSeries,
} = useMoviesPremieres('popular-movies')
const {
  data: popularSeries,
  isLoading: isLoadingPopularSeries,
  error: errorPopularSeries,
} = useMoviesPremieres('popular-series')
const {
  data: topAll,
  isLoading: isLoadingTopAll,
  error: errorTopAll,
} = useMoviesPremieres('top-all')

const premieresMovies = computed(() => premieres.value?.items.slice(0, 20) ?? [])
const popularMoviesSeries = computed(() => popularMovies.value?.items.slice(0, 20) ?? [])
const popularSeriesMovies = computed(() => popularSeries.value?.items.slice(0, 20) ?? [])
const topAllMovies = computed(() => topAll.value?.items.slice(0, 20) ?? [])
</script>

<template>
  <section class="text-white py-16 px-10 max-[768px]:px-4 rounded-lg">
    <h1 class="text-5xl max-[768px]:text-4xl max-[400px]:text-3xl font-bold mb-4">Your personal movie galaxy</h1>
    <p class="text-lg max-[400px]:text-sm text-gray-300">New movies, classics, and collections for every taste.</p>
  </section>

  <section class="flex flex-col gap-20 max-[768px]:gap-10 film-swiper px-2">
    <SlidersMovie
      :title="'Top All'"
      :data="topAllMovies"
      :isLoading="isLoadingTopAll"
      :error="errorTopAll?.message"
      href="top-all"
    />
    <SlidersMovie
      :title="'Popular Movies'"
      :data="popularMoviesSeries"
      :isLoading="isLoadingSeries"
      :error="errorSeries?.message"
      href="popular-movies"
    />
    <SlidersMovie
      :title="'Popular Series'"
      :data="popularSeriesMovies"
      :isLoading="isLoadingPopularSeries"
      :error="errorPopularSeries?.message"
      href="popular-series"
    />
    <SlidersMovie
      :title="'Premieres'"
      :data="premieresMovies"
      :isLoading="isLoading"
      :error="error?.message"
      href="premieres"
    />
  </section>
</template>
