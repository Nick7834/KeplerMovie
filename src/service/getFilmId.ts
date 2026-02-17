import { useQueries, useQuery } from '@tanstack/vue-query'
import api from './api'
import { computed, type Ref } from 'vue'

const fetchMovie = async (id: string, signal: AbortSignal) => {
  const res = await api.get(`/api/v2.2/films/${id}`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_FILM_ID,
    },
  })
  return res.data
}

const fetchSimilar = async (id: string, signal: AbortSignal) => {
  const res = await api.get(`/api/v2.2/films/${id}/similars`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_SIMILAR,
    },
  })
  return res.data.items
}

const fetchVideo = async (id: string, signal: AbortSignal) => {
  const res = await api.get(`/api/v2.2/films/${id}/videos`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_VIDEO,
    },
  })
  return res.data.items
}

const fetchExternalSource = async (id: string, signal: AbortSignal) => {
  const res = await api.get(`/api/v2.2/films/${id}/external_sources`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_POSTER,
    },
  })
  return res.data.items
}

const fetchBudget = async (id: string, signal: AbortSignal) => {
  const res = await api.get(`/api/v2.2/films/${id}/box_office`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_BUDGET,
    },
  })
  return res.data.items
}

const fetchPhotos = async (id: string, signal: AbortSignal, type: string) => {
  const res = await api.get(`/api/v2.2/films/${id}/images`, {
    signal,
    headers: {
      'X-API-KEY': import.meta.env.VITE_API_KEY_POSTER,
    },
    params: {
      type: type,
    },
  })
  return res.data.items
}

export const useMovieId = (id: string, activeTab: Ref<string>) => {
  const mainQueries = useQueries({
    queries: [
      {
        queryKey: ['movie', id],
        queryFn: ({ signal }) => fetchMovie(id, signal),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
      },
      {
        queryKey: ['similar', id],
        queryFn: ({ signal }) => fetchSimilar(id, signal),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
      },
      {
        queryKey: ['external-source', id],
        queryFn: ({ signal }) => fetchExternalSource(id, signal),
        staleTime: 1000 * 60 * 5,
      },
      {
        queryKey: ['budget', id],
        queryFn: ({ signal }) => fetchBudget(id, signal),
        staleTime: 1000 * 60 * 5,
      },
    ],
  })

  const tabQuery = useQuery({
    queryKey: computed(() => ['tab-active', id, activeTab.value]),
    queryFn: ({ signal }) => {
      return activeTab.value === 'trailers'
        ? fetchVideo(id, signal)
        : fetchPhotos(id, signal, 'STILL')
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  const backupPoster = useQuery({
    queryKey: ['backup-poster', id],
    queryFn: ({ signal }) => fetchPhotos(id, signal, 'STILL'),
    enabled: computed(() => {
      const movie = mainQueries.value[0].data
      return !!movie && !movie.coverUrl
    }),
    select: (data) => data[0]?.imageUrl
  })

  return {
    movie: mainQueries,
    similar: mainQueries,
    externalSource: mainQueries,
    budget: mainQueries,
    tabData: tabQuery,
    backupPoster
  }
}
