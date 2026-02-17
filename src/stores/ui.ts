import { defineStore } from 'pinia'
import { ref, warn, watch } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const isModalOpen = ref(false)
  const globalSearch = ref('')
  const debouncedSearch = ref('')

  let timeoutId: ReturnType<typeof setTimeout> | undefined

  watch(globalSearch, (newValue) => {
    if (timeoutId) clearTimeout(timeoutId)

    timeoutId = setTimeout(() => {
      debouncedSearch.value = newValue
    }, 500)
  })

  const openModal = () => {
    isModalOpen.value = true
  }
  const closeModal = () => {
    isModalOpen.value = false
  }

  return {
    isModalOpen,
    globalSearch,
    debouncedSearch,
    openModal,
    closeModal,
  }
})
