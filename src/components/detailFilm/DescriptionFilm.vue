<script setup lang="ts">
import type { Film } from '@/types/film.type'
import { Skeleton } from '../ui/skeleton'
import { useFormattedLength } from '@/composables/useFormattedLength'
import { useRatingColor } from '@/composables/useRatingColor'

const { movie, isLoading } = defineProps<{
  movie: Film
  isLoading: boolean
  budget: { amount: number; symbol: string }[]
}>()

const { ratingColor } = useRatingColor(() => movie)
const { formattedLength } = useFormattedLength(() => movie)
</script>

<template>
  <Skeleton v-if="isLoading" class="bg-white/10 h-40 mt-20" />

  <div
    v-else
    class="grid grid-cols-[2fr_1fr] gap-[clamp(3.125rem,-7.751rem+22.66vw,12.5rem)] max-[768px]:flex max-[768px]:flex-col-reverse text-white mt-20"
  >
    <div>
      <h2 class="text-2xl font-semibold mb-4">About the Movie</h2>

      <p>
        {{ movie?.description }}
      </p>

      <table class="mt-10" style="width: 100%; border-collapse: collapse; font-family: sans-serif">
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Countries</td>
          <td style="padding: 10px">
            <span class="flex flex-wrap gap-2"
              ><span
                v-for="(country, index) in movie?.countries"
                :key="index"
                class="bg-white/30 px-3 py-1 rounded-md text-sm"
                >{{ country.country || '-' }}</span
              ></span
            >
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Original title</td>
          <td style="padding: 10px">
            {{ movie?.nameOriginal || movie?.nameEn || movie?.nameRu || '-' }}
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Genre</td>
          <td style="padding: 10px">
            <span class="flex flex-wrap gap-2"
              ><span
                v-for="(genge, index) in movie?.genres"
                :key="index"
                class="bg-white/30 px-3 py-1 rounded-md text-sm"
                >{{ genge.genre || '-' }}</span
              ></span
            >
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Duration</td>
          <td style="padding: 10px">{{ formattedLength || '-' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Year</td>
          <td style="padding: 10px">{{ movie?.year || '-' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Restrictions</td>
          <td style="padding: 10px">
            {{ movie?.ratingAgeLimits ? movie.ratingAgeLimits.replace('age', '') + '+' : '-' }}
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Budget</td>
          <td style="padding: 10px">
            {{ budget[0]?.amount.toLocaleString() || '-' }}{{ budget[0]?.symbol }}
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #333">
          <td style="padding: 10px; color: #888">Critics' ratings</td>
          <td style="padding: 10px">
            {{ movie?.ratingRfCriticsVoteCount || '-' }}
          </td>
        </tr>
      </table>
    </div>
    <div class="flex gap-5 bg-[#232d34] w-fit h-fit py-5 px-10 rounded-2xl">
      <span :class="ratingColor + ' text-4xl font-bold'" class="text-4xl font-bold">{{
        movie?.ratingKinopoisk || movie.ratingImdb || '-'
      }}</span>
      <h3 class="text-[14px] font-medium">Rating</h3>
    </div>
  </div>
</template>
