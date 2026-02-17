<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Genre } from '@/types/film.type'
import { useUiStore } from '@/stores/ui'

const { filmId, title, image, rating, genres } = defineProps({
  filmId: Number,
  title: String,
  image: String,
  rating: Number,
  genres: Array<Genre>,
})

const ui = useUiStore()
</script>

<template>
  <RouterLink
    :to="`/movie/${filmId}`"
    class="w-full max-w-56 group relative"
    @click="ui.closeModal()"
  >
    <div
      class="overflow-hidden flex flex-col bg-cover bg-no-repeat bg-center relative top-0 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)] rounded-xl transition-all ease-in-out duration-300 group-hover:scale-105"
      :style="{
        backgroundImage: image ? `url(${image})` : undefined,
        backgroundColor: image ? undefined : '#4B5563',
      }"
    >
      <div
        class="absolute inset-0 bg-black bg-opacity-50 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-70"
      ></div>

      <div
        class="absolute -bottom-12.5 flex flex-col justify-end p-4 opacity-0 transition-all duration-300 group-hover:opacity-100 text-white group-hover:bottom-0"
      >
        <span class="text-2xl font-semibold">{{ rating ?? '' }}</span>
        <h2 class="mt-2 text-lg font-semibold tracking-[.32px] leading-5">{{ title }}</h2>
        <span class="mt-2 text-xs font-medium">{{
          genres?.map((genre) => genre.genre).join(', ')
        }}</span>
      </div>
    </div>
  </RouterLink>
</template>
