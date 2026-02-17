import { ref, onMounted, onUnmounted } from 'vue'

export function useSkeletonCount() {
  const skeletonCount = ref(6)

  const updateCount = () => {
    const width = window.innerWidth

    if (width < 450) {
      skeletonCount.value = 2
    } else if (width < 600) {
      skeletonCount.value = 3
    } else if (width < 1000) {
      skeletonCount.value = 4
    } else if (width < 1200) {
      skeletonCount.value = 5
    } else {
      skeletonCount.value = 6
    }
  }

  onMounted(() => {
    updateCount()
    window.addEventListener('resize', updateCount)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateCount)
  })

  return {
    skeletonCount,
  }
}
