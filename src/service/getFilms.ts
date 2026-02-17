import api from '@/service/api'
import { useInfiniteQuery, useQuery } from '@tanstack/vue-query'

const API_KEY = import.meta.env.VITE_API_KEY_FILM_ID

interface Params {
  type: string
  year: number
  month: string
  page: number
  limit: number
}

const fetchMovies = async (category: string, page = 1, limit = 20) => {
  const now = new Date()
  const months = [
    'JANUARY',
    'FEBRUARY',
    'MARCH',
    'APRIL',
    'MAY',
    'JUNE',
    'JULY',
    'AUGUST',
    'SEPTEMBER',
    'OCTOBER',
    'NOVEMBER',
    'DECEMBER',
  ]

  let url = ''
  const params = {} as Params

  switch (category) {
    case 'premieres':
      url = '/api/v2.2/films/premieres'
      params.year = now.getFullYear()
      params.month = months[now.getMonth()] as string
      break
    case 'popular-movies':
      url = '/api/v2.2/films/collections'
      params.type = 'TOP_POPULAR_MOVIES'
      params.page = page
      params.limit = limit
      break
    case 'popular-series':
      url = '/api/v2.2/films/collections'
      params.type = 'POPULAR_SERIES'
      params.page = page
      params.limit = limit
      break
    case 'top-all':
      url = '/api/v2.2/films/collections'
      params.type = 'TOP_POPULAR_ALL'
      params.page = page
      params.limit = limit
      break
    case 'top-movies':
      url = '/api/v2.2/films/collections'
      params.type = 'TOP_250_MOVIES'
      params.page = page
      params.limit = limit
      break
    case 'top-series':
      url = '/api/v2.2/films/collections'
      params.type = 'TOP_250_TV_SHOWS'
      params.page = page
      params.limit = limit
      break
  }

  const response = await api.get(url, { params, headers: { 'X-API-KEY': API_KEY } })
  const totalPages = response.data.totalPages || 5
  return {
    items: response.data.items,
    nextPage: page < totalPages ? page + 1 : undefined,
  }
}

export const useMoviesPremieres = (category: string) => {
  return useQuery({
    queryKey: ['movies', category],
    queryFn: () => fetchMovies(category),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })
}

export const useMoviesInfinite = (category: string) => {
  return useInfiniteQuery({
    queryKey: ['movies', category, 'infinite'],
    queryFn: ({ pageParam = 1 }) => fetchMovies(category, pageParam, 20),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
  })
}
