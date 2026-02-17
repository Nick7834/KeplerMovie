import FilmPage from '@/views/FilmPage.vue'
import HomePage from '@/views/HomePage.vue'
import MoviesPage from '@/views/MoviesPage.vue'
import NotFound from '@/views/NotFound.vue'
import PopularMoviesPage from '@/views/PopularMoviesPage.vue'
import PopularSeriesPage from '@/views/PopularSeriesPage.vue'
import PremieresPage from '@/views/PremieresPage.vue'
import ShowsPage from '@/views/ShowsPage.vue'
import TopAllPage from '@/views/TopAllPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/movie/:id',
    name: 'Movie',
    component: FilmPage,
  },
  {
    path: '/top-all',
    name: 'TopAll',
    component: TopAllPage,
  },
  {
    path: '/popular-movies',
    name: 'PopularMovies',
    component: PopularMoviesPage,
  },
  {
    path: '/popular-series',
    name: 'PopularSeries',
    component: PopularSeriesPage,
  },
  {
    path: '/premieres',
    name: 'PremieresPage',
    component: PremieresPage,
  },
  {
    path: '/movies',
    name: 'Movies',
    component: MoviesPage,
  },
  {
    path: '/tv-shows',
    name: 'TvShows',
    component: ShowsPage,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
})

export default router
