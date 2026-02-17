<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { X } from 'lucide-vue-next'
import { nextTick, ref } from 'vue'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useUiStore } from '@/stores/ui'
import SearchResult from './SearchResult.vue'

const ui = useUiStore()
const inputRef = ref<HTMLInputElement | null>(null)

const openFun = () => {
  ui.openModal()
  nextTick(() => {
    inputRef.value?.focus()
  })
}
</script>

<template>
  <Button
    variant="secondary"
    class="block w-fit h-fit p-0! bg-0 hover:bg-0 text-white hover:text-[#85b6ff] transition duration-150 ease-in-out"
    @click="openFun"
    ><Search class="size-4.5 max-[360px]:size-4 transition duration-150 ease-in-out"
  /></Button>
  <div
    v-if="ui.isModalOpen"
    class="absolute top-0 left-0 flex items-center w-full h-full bg-[#0e1418] border-[#ffffff]/20 rounded-xl"
  >
    <Input
      ref="inputRef"
      placeholder="Search"
      class="px-5 text-white h-full placeholder:text-white border-0 select-all"
      v-model="ui.globalSearch"
      @keydown.esc="ui.closeModal"
    />
    <Button
      variant="secondary"
      class="block bg-0 hover:bg-0 text-white hover:text-[#85b6ff] transition duration-150 ease-in-out"
      @click="ui.closeModal"
      ><X class="size-4.5 transition duration-150 ease-in-out"
    /></Button>
  </div>
  <SearchResult />
</template>
