<script setup lang="ts">
import { useRoute } from 'vue-router';


  const param = useRoute().params;

</script>

<template>
  <div>{{ param }}</div>
</template>

<style scoped>
</style>
