<script setup lang="ts">
import type { Film } from '@/types/film.type'
import SkeletonTop from './ui/SkeletonTop.vue'
import { Button } from '../ui/button'
import { useFormattedLength } from '@/composables/useFormattedLength'
import { useRatingColor } from '@/composables/useRatingColor'
import { useScrollToExternal } from '@/composables/useScrollToExternal'

const { movie, isLoading } = defineProps<{
  movie: Film
  isLoading: boolean
  poster: string
}>()

const { ratingColor } = useRatingColor(() => movie)
const { formattedLength } = useFormattedLength(() => movie)

const { scrollToExternal } = useScrollToExternal('external')
</script>

<template>
  <SkeletonTop v-if="isLoading" />
  <div
    v-else
    class="-mt-20 pt-50 bg-cover bg-no-repeat text-white relative max-[768px]:-mx-3.75 max-[768px]:px-3.75"
    :style="{
      backgroundImage: movie?.coverUrl || poster ? `url(${movie?.coverUrl || poster})` : undefined,
    }"
  >
    <div class="max-w-xl relative z-10">
      <span class="text-gray-200 font-me text-sm mb-6 block">{{ movie?.type }}</span>
      <h1 class="text-7xl font-bold mb-6 tracking-tight max-[768px]:text-4xl">
        {{ movie?.nameRu }}
      </h1>
      <ul class="flex items-center space-x-4 mb-4 text-[15px] font-medium">
        <li :class="ratingColor + ' font-bold'">
          {{ movie?.ratingKinopoisk || movie.ratingImdb }}
        </li>
        <li v-if="movie?.year" class="text-gray-300">{{ movie?.year }}</li>
        <li v-if="formattedLength" class="text-gray-300">{{ formattedLength }}</li>
        <li
          v-if="movie?.ratingAgeLimits"
          class="flex items-center justify-center border border-gray-500 rounded-full w-8 h-8 shrink text-xs"
        >
          {{ movie?.ratingAgeLimits.replace('age', '') }}+
        </li>
      </ul>
      <ul class="flex flex-wrap gap-2 mb-8">
        <li
          v-for="(value, index) in movie?.genres"
          :key="index"
          class="bg-white/20 px-3 py-1 rounded-md text-sm"
        >
          {{ value.genre }}
        </li>
      </ul>
      <p class="text-gray-200 leading-relaxed max-w-lg text-base">
        {{ movie?.shortDescription || movie?.description }}
      </p>
      <Button
        variant="secondary"
        class="mt-6 bg-[#85b6ff] text-white font-semibold max-w-100 w-full px-6 py-6 rounded-lg shadow-md hover:bg-[#85b6ff]/80 hover:shadow-lg active:scale-95 transition duration-150 ease-in-out"
        @click="scrollToExternal"
      >
        Look
      </Button>
    </div>

    <div
      class="absolute inset-0 pointer-events-none"
      style="
        background:
          linear-gradient(to left, #11181d 0%, rgba(17, 24, 29, 0) 10%),
          linear-gradient(to left, rgba(17, 24, 29, 0) 0%, #11181d 100%),
          linear-gradient(to top, rgba(17, 24, 29, 0) 80%, #11181d 100%),
          linear-gradient(to bottom, rgba(17, 24, 29, 0) 0%, #11181d 100%);
      "
    ></div>
  </div>
</template>
