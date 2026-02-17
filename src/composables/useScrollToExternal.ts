export const useScrollToExternal = (link: string) => {
  const scrollToExternal = () => {
    const el = document.getElementById(link)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }
  return { scrollToExternal }
}
