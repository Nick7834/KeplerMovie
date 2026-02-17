<script setup lang="ts">
import { Skeleton } from '../ui/skeleton'

const { external, isLoading } = defineProps<{
  external: { platform: string; url: string; logoUrl: string }[]
  isLoading: boolean
}>()
</script>

<template>
  <h2 class="mt-20 text-2xl font-semibold mb-4 text-white" id="external">Look</h2>

  <Skeleton v-if="isLoading" class="bg-white/10 h-10" />

  <div v-else-if="external.length === 0" class="text-white font-medium text-[14px]">
    Nothing found
  </div>

  <div v-else>
    <div class="flex flex-wrap gap-4">
      <a
        :href="item.url"
        target="_blank"
        v-for="item in external"
        :key="item.url"
        class="flex flex-col gap-1 items-center justify-center group"
      >
        <img
          :src="item.logoUrl"
          :alt="item.platform"
          class="object-contain w-20 h-20 transition-all duration-300 group-hover:-translate-y-1 rounded-[15px]"
          loading="lazy"
        />
        <span class="text-[14px] font-medium text-white">{{ item.platform }}</span>
      </a>
    </div>
  </div>
</template>
