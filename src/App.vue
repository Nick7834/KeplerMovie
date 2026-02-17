<script setup lang="ts">
import { RouterView } from 'vue-router'
import MainContainer from './components/MainContainer.vue'
import HeaderBlock from './components/HeaderBlock.vue'
</script>

<template>
  <MainContainer>
    <HeaderBlock />
    <main>
      <RouterView :key="$route.fullPath" />
    </main>
    <footer class="mt-10"></footer>
  </MainContainer>
</template>
