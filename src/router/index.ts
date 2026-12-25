// Composables
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'playground',
    component: () => import('@/views/Playground/index.vue'),
  },
  {
    path: '/consumer-check',
    name: 'consumer-check',
    component: () => import('@/views/ConsumerCheck.vue'),
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
