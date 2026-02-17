<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { Popcorn } from 'lucide-vue-next'
import SearchForm from './Search/SearchForm.vue'
import { ref } from 'vue'
import { useUiStore } from '@/stores/ui'
import { onClickOutside } from '@vueuse/core'

const route = useRoute()
const nav = [
  {
    title: 'Movies',
    path: '/movies',
  },
  {
    title: 'TV Shows',
    path: '/tv-shows',
  },
]

const ui = useUiStore()
const searchFormRef = ref<HTMLElement | null>(null)

onClickOutside(searchFormRef, () => {
  if (ui.isModalOpen) {
    ui.isModalOpen = false
  }
})
</script>

<template>
  <header
    class="px-3.75 sticky top-3 w-full z-100 flex items-center justify-between py-2 my-3 border border-[#ffffff]/20 rounded-xl"
  >
    <div
      className="absolute top-0 left-0 bg-[#11181d]/50 backdrop-blur-sm w-full h-full z-[-1] border-[#ffffff]/20 rounded-xl"
    ></div>
    <RouterLink
      to="/"
      class="flex items-center gap-2 text-white text-2xl max-[768px]:text-base max-[360px]:text-[14px] max-[768px]:gap-1 font-bold"
      ><Popcorn class="max-[768px]:size-4 max-[360px]:size-3" />
      <span class="translate-y-px">KeplerMovie</span></RouterLink
    >

    <div class="flex items-center gap-6 max-[768px]:gap-4 max-[360px]:gap-2">
      <div ref="searchFormRef">
        <SearchForm />
      </div>

      <nav class="flex items-center gap-6 max-[768px]:gap-4 max-[360px]:gap-2">
        <RouterLink
          v-for="item in nav"
          :key="item.title"
          :to="item.path"
          exact-active-class="text-[#85b6ff]"
          :class="[
            'text-white text-base max-[768px]:text-[14px] max-[360px]:text-[12px] font-medium hover:text-[#85b6ff] transition duration-150 ease-in-out',
            route.path === item.path ? 'text-[#85b6ff]!' : 'hover:text-[#85b6ff]',
          ]"
        >
          {{ item.title }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped></style>
