<script setup lang="ts">
import FilmList from '@/components/FilmList/FilmList.vue'
</script>

<template>
  <h1 class="text-white text-4xl max-[768px]:text-3xl max-[500px]:text-2xl font-bold mt-10 max-[768px]:mt-7">Popular Series</h1>

  <FilmList :category="'popular-series'" />
</template>
