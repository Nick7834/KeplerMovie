<script setup lang="ts">
import { useMoviesSearch } from '@/service/getSearch'
import { useUiStore } from '@/stores/ui'
import { useEventListener, useInfiniteScroll } from '@vueuse/core'
import { computed, ref } from 'vue'
import FilmItem from '../Film/FilmItem.vue'
import { Skeleton } from '../ui/skeleton'

const scrollContainer = ref<HTMLElement | null>(null)
const ui = useUiStore()
const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, error } = useMoviesSearch(
  () => ui.debouncedSearch,
)
const searchMovies = computed(() => data.value?.pages.flatMap((page) => page.items) ?? [])

useInfiniteScroll(
  scrollContainer,
  () => {
    if (hasNextPage.value && !isFetchingNextPage.value) {
      fetchNextPage()
    }
  },
  { distance: 300 },
)

useEventListener(window, 'keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape' && ui.isModalOpen) {
    ui.isModalOpen = false
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-00 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="ui.isModalOpen && ui.debouncedSearch.trim().length > 0"
      class="scrollbar absolute top-13 max-[768px]:top-11 left-0 w-full py-3 bg-[#11181d]/50 backdrop-blur-[20px] rounded-2xl border border-[#ffffff]/70"
    >
      <div ref="scrollContainer" class="scrollbar h-150 px-3 w-full overflow-auto">
        <div
          v-if="isLoading"
          class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 w-full"
        >
          <Skeleton
            v-for="n in 12"
            :key="'initial-' + n"
            class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]"
          />
        </div>

        <div v-else-if="error" class="text-white font-medium text-[14px]">
          Error: {{ error.message }}
        </div>

        <div
          v-else-if="!searchMovies.length && !isLoading"
          class="text-white font-medium text-[14px] flex flex-col w-full justify-center items-center h-full"
        >
          Nothing found
        </div>

        <div
          v-else-if="data"
          class="py-3 text-white font-medium text-[14px] grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 max-[768px]:gap-3"
        >
          <FilmItem
            v-for="film in searchMovies"
            :key="film.filmId"
            :filmId="film.filmId"
            :title="film.nameRu"
            :image="film.posterUrlPreview"
            :rating="film.ratingKinopoisk"
            :genres="film.genres"
          />

          <template v-if="isFetchingNextPage">
            <Skeleton
              v-for="n in 12"
              :key="'next-' + n"
              class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]"
            />
          </template>
        </div>
      </div>
    </div>
  </Transition>
</template>
