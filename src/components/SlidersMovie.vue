<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import FilmItem from './Film/FilmItem.vue'
import { ChevronRight } from 'lucide-vue-next'
import { ChevronLeft } from 'lucide-vue-next'
import { Navigation } from 'swiper/modules'
import { Button } from './ui/button'
import { Skeleton } from './ui/skeleton'
import type { Film } from '@/types/film.type'
import { ref } from 'vue'
import type { Swiper as SwiperType } from 'swiper/types'
import { useSkeletonCount } from '@/composables/useSkeletonCount'

const { title, data, isLoading, error, href } = defineProps({
  title: String,
  data: Array<Film>,
  isLoading: Boolean,
  error: String,
  href: String,
})

const showNavigation = ref(false)

const updateNavigationVisibility = (swiper: SwiperType) => {
  showNavigation.value = !swiper.isLocked
}

const { skeletonCount } = useSkeletonCount()

const uniqueId = title!.toLowerCase().replace(/\s+/g, '-') + '-' + crypto.randomUUID()
</script>

<template>
  <div>
    <div class="flex items-center gap-2 justify-between">
      <RouterLink
        v-if="href"
        :to="`/${href}`"
        class="w-fit flex items-center gap-2 text-2xl max-[400px]:text-[18px] max-[400px]:gap-1 font-semibold text-white group"
      >
        {{ title }}
        <ChevronRight class="group-hover:translate-x-1 transition-all duration-300" />
      </RouterLink>
      <h2 v-else class="text-2xl font-semibold text-white">{{ title }}</h2>

      <div v-show="showNavigation" class="flex gap-2">
        <Button
          variant="secondary"
          :class="
            `swiper-prev-${uniqueId}` +
            ' w-10 h-10 shrink p-2 rounded-full bg-white/10 hover:bg-white/20'
          "
        >
          <ChevronLeft class="text-white size-6" />
        </Button>
        <Button
          variant="secondary"
          :class="
            `swiper-next-${uniqueId}` +
            ' w-10 h-10 shrink p-2 rounded-full bg-white/10 hover:bg-white/20'
          "
        >
          <ChevronRight class="text-white size-6" />
        </Button>
      </div>
    </div>
    <div
      v-if="isLoading"
      class="mt-5 grid grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6 gap-5 w-full"
    >
      <Skeleton
        v-for="n in skeletonCount"
        :key="n"
        class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]"
      />
    </div>
    <div v-else-if="error">
      <p v-if="error" class="text-[#fe6262] text-lg mt-5">
        {{ error }}
      </p>
    </div>
    <Swiper
      v-else
      ref="swiperRef"
      class="mt-5 w-full"
      :slides-per-view="6"
      :space-between="20"
      :speed="400"
      :modules="[Navigation]"
      :navigation="{
        nextEl: `.swiper-next-${uniqueId}`,
        prevEl: `.swiper-prev-${uniqueId}`,
      }"
      :breakpoints="{
        0: { slidesPerView: 2 },
        450: { slidesPerView: 3 },
        600: { slidesPerView: 4 },
        1000: { slidesPerView: 5 },
        1200: { slidesPerView: 6 },
      }"
      @swiper="updateNavigationVisibility"
      @breakpoint="updateNavigationVisibility"
      @resize="updateNavigationVisibility"
    >
      <SwiperSlide v-for="film in data" :key="film.kinopoiskId">
        <FilmItem
          :filmId="film.kinopoiskId || film.filmId"
          :title="film.nameRu"
          :image="film.posterUrlPreview"
          :rating="film.ratingKinopoisk || film.ratingImdb"
          :genres="film.genres"
        />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style scoped>
:deep(.swiper-button-disabled) {
  pointer-events: none;
}
:deep(.swiper-button-disabled) {
  opacity: 0.6;
}
</style>
