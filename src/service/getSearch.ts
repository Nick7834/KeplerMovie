import { useInfiniteQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import api from './api'

const fetchMovies = async (globalSearch: string, page = 1, signal: AbortSignal) => {
  if (!globalSearch.trim())
    return {
      items: [],
      nextPage: undefined,
    }
  const res = await api.get('/api/v2.1/films/search-by-keyword', {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_SEARCH,
      'Content-Type': 'application/json',
    },
    params: {
      keyword: globalSearch,
      page: page,
    },
  })
  const totalPages = Math.min(res.data.pagesCount ?? 1, 20)
  return {
    items: res.data.films,
    nextPage: page < totalPages ? page + 1 : undefined,
  }
}

export const useMoviesSearch = (debouncedSearch: () => string) => {
  return useInfiniteQuery({
    queryKey: ['movies-search', debouncedSearch],
    queryFn: ({ pageParam = 1, signal }) => fetchMovies(debouncedSearch(), pageParam, signal),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })
}
