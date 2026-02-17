<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[calc(100vh-120px)]">
    <h1 class="text-white text-4xl max-[768px]:text-3xl max-[500px]:text-2xl font-bold mb-4">404 — Not Found</h1>
    <RouterLink
      to="/"
      class="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition"
    >
      Back to Home
    </RouterLink>
  </div>
</template>
