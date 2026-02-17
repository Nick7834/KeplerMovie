<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import type { Swiper as SwiperType } from 'swiper/types'
import { Navigation } from 'swiper/modules'
import { ref } from 'vue'
import { Button } from '../ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const { image } = defineProps<{
  image: { imageUrl: string; previewUrl: string }[]
}>()

const showNavigation = ref(false)

const updateNavigationVisibility = (swiper: SwiperType) => {
  showNavigation.value = !swiper.isLocked
}
</script>

<template>
  <div class="relative group w-full px-7 max-[768px]:px-0">
    <Button
      variant="secondary"
      class="swiper-prev-tab absolute left-0 top-1/2 -translate-y-1/2 w-5 h-full shrink p-2 rounded-full bg-white/10 hover:bg-white/20 max-[768px]:hidden"
    >
      <ChevronLeft class="text-white size-6" />
    </Button>
    <Button
      variant="secondary"
      class="swiper-next-tab absolute right-0 top-1/2 -translate-y-1/2 w-5 h-full shrink p-2 rounded-full bg-white/10 hover:bg-white/20 max-[768px]:hidden"
    >
      <ChevronRight class="text-white size-6" />
    </Button>

    <Swiper
      class="mt-5 w-full"
      :slides-per-view="4"
      :space-between="10"
      :speed="400"
      :modules="[Navigation]"
      :navigation="{
        nextEl: '.swiper-next-tab',
        prevEl: '.swiper-prev-tab',
      }"
      :breakpoints="{
        0: { slidesPerView: 1.1 },
        500: { slidesPerView: 2 },
        650: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
      }"
      @swiper="updateNavigationVisibility"
      @breakpoint="updateNavigationVisibility"
      @resize="updateNavigationVisibility"
    >
      <SwiperSlide v-for="img in image" :key="img.previewUrl">
        <img
          :src="img.previewUrl"
          class="w-full h-48 max-[500px]:h-54 object-cover rounded-lg select-none"
          loading="lazy"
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
