<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton';

</script>

<template>
  <div class="pt-30">
    <Skeleton class="bg-white/10 max-w-20 w-full h-5 mb-6" />
    <Skeleton class="bg-white/10 max-w-120 w-full h-18 mb-6" />

    <ul class="flex items-center space-x-4">
      <Skeleton v-for="value in 4" :key="value" class="bg-white/10 max-w-10 w-full h-6 mb-6" />
    </ul>

    <ul class="flex flex-wrap gap-2 mb-8">
      <Skeleton v-for="value in 4" :key="value" class="bg-white/10 max-w-23 w-full h-8" />
    </ul>
    <Skeleton class="bg-white/10 max-w-110 w-full h-30 mb-6" />
  </div>
</template>

<style scoped></style>
