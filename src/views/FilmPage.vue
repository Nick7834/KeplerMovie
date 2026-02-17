<script setup lang="ts">
import DescriptionFilm from '@/components/detailFilm/DescriptionFilm.vue'
import DetailFilmTop from '@/components/detailFilm/DetailFilmTop.vue'
import ExternalFilm from '@/components/detailFilm/ExternalFilm.vue'
import FilmMaterials from '@/components/detailFilm/FilmMaterials.vue'
import SlidersMovie from '@/components/SlidersMovie.vue'
import { Skeleton } from '@/components/ui/skeleton'
import { useSkeletonCount } from '@/composables/useSkeletonCount'
import { useMovieId } from '@/service/getFilmId'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const { skeletonCount } = useSkeletonCount()
const route = useRoute()
const id = route.params.id as string

const currentTab = ref<string>('trailers')
const results = useMovieId(id, currentTab)

const movie = computed(() => results.movie.value[0].data || {})
const similar = computed(() => results.similar.value?.[1]?.data || [])
const external = computed(() => results.externalSource.value[2].data || {})
const budget = computed(() => results.budget.value[3].data || {})
const rawTabData = computed(() => results.tabData.data.value || [])
const poster = computed(() => results.backupPoster.data.value || [])

const isTabLoading = computed(() => results.tabData.isLoading.value)
const displayData = computed(() => {
  if (currentTab.value === 'trailers') {
    return rawTabData.value.filter((item: { site: string }) => item.site === 'YOUTUBE')
  }
  return rawTabData.value
})

const onTabChange = (newTab: string) => {
  currentTab.value = newTab
}
</script>

<template>
  <DetailFilmTop :movie="movie" :poster="poster" :isLoading="results.movie.value[0].isLoading" />

  <div
    v-if="results.similar.value[1].isLoading"
    class="mt-20 grid gap-5 w-full grid-cols-2 min-[450px]:grid-cols-3 min-[600px]:grid-cols-4 min-[1000px]:grid-cols-5 min-[1200px]:grid-cols-6"
  >
    <Skeleton
      v-for="n in skeletonCount"
      :key="n"
      class="bg-white/10 w-full h-[clamp(11.875rem,9.893rem+9.91vw,18.75rem)] max-[450px]:h-[clamp(11.875rem,2.644rem+46.15vw,15.625rem)]"
    />
  </div>

  <div
    v-else-if="similar.length > 0 && !results.similar.value[1].isLoading"
    class="flex flex-col gap-20 film-swiper px-2"
  >
    <SlidersMovie
      class="pt-20"
      title="Similar"
      :data="similar"
      :isLoading="results.similar.value[1].isLoading"
    />
  </div>

  <DescriptionFilm :movie="movie" :isLoading="results.movie.value[0].isLoading" :budget="budget" />

  <FilmMaterials :content="displayData" :isLoading="isTabLoading" @change-tab="onTabChange" />

  <ExternalFilm :external="external" :isLoading="results.externalSource.value[2].isLoading" />
</template>
