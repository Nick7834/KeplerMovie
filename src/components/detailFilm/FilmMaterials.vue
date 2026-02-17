<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'
import VideoPlayer from './VideoPlayer.vue'
import FootageBlock from './FootageBlock.vue'
import type { TabItem } from '@/types/tabMain.type'

const { content, isLoading } = defineProps<{
  content: TabItem[]
  isLoading: boolean
}>()

const emit = defineEmits<{
  (e: 'changeTab', tab: string): void
}>()

const active = ref('trailers')

const handleTabChange = (tabName: string) => {
  active.value = tabName
  emit('changeTab', tabName)
}
</script>

<template>
  <div class="mt-20">
    <div class="flex gap-5">
      <Button
        variant="secondary"
        :class="[
          'text-white font-semibold bg-white/10 px-6 py-6 rounded-lg shadow-md hover:bg-white/20 active:scale-95 transition duration-150 ease-in-out',
          active === 'trailers' && 'bg-[#85b6ff] hover:bg-[#85b6ff]/80',
        ]"
        @click="handleTabChange('trailers')"
        >Trailers</Button
      >
      <Button
        variant="secondary"
        :class="[
          'text-white font-semibold bg-white/10 px-6 py-6 rounded-lg shadow-md hover:bg-white/20 active:scale-95 transition duration-150 ease-in-out',
          active === 'footage' && 'bg-[#85b6ff] hover:bg-[#85b6ff]/80',
        ]"
        @click="handleTabChange('footage')"
        >Footage</Button
      >
    </div>

    <div class="mt-10">
      <div v-if="active === 'trailers'">
        <div v-if="isLoading"><Skeleton class="bg-white/10 h-60 max-w-100 w-full" /></div>
        <span v-else-if="content.length === 0" class="text-white font-medium text-[14px]"
          >Nothing found</span
        >
        <VideoPlayer
          v-else-if="content && content[0]"
          :url="content[0].url || ''"
          :name="content[0].name || ''"
        />
      </div>

      <div v-if="active === 'footage'">
        <div v-if="isLoading" class="grid grid-cols-3 max-[500px]:grid-cols-1 gap-2">
          <Skeleton v-for="n in 2" :key="n" class="bg-white/10 h-60 w-full max-[500px]:hidden" />
          <Skeleton class="bg-white/10 h-60 w-full max-[500px]:block" />
        </div>
        <span v-else-if="content.length === 0" class="text-white font-medium text-[14px]"
          >Nothing found</span
        >
        <FootageBlock
          v-else
          :data="content"
          :image="
            content.map((item) => ({
              imageUrl: item.imageUrl ?? '',
              previewUrl: item.previewUrl ?? '',
            }))
          "
        />
      </div>
    </div>
  </div>
</template>
