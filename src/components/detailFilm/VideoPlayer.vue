<script setup lang="ts">
import { computed } from 'vue'
import VuePlyr from 'vue-plyr'

const props = defineProps<{ url: string; name: string }>()

const embedUrl = computed(() => {
  if (!props.url) return ''
  if (props.url.includes('youtube.com/embed/')) return props.url
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = props.url.match(regExp)
  const videoId = match?.[2]

  return videoId && videoId.length === 11 ? `https://www.youtube.com/embed/${videoId}` : props.url
})
</script>

<template>
  <div class="max-w-100 w-full rounded-2xl overflow-hidden">
    <VuePlyr :key="url">
      <div class="plyr__video-embed">
        <iframe
          :src="embedUrl"
          :title="name"
          allowfullscreen
          allowtransparency
          allow="autoplay"
        ></iframe>
      </div>
    </VuePlyr>
  </div>
  <span class="block mt-2 px-2 text-white font-medium">{{ name }}</span>
</template>
