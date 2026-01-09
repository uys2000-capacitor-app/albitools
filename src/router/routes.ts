import type { RouteRecordRaw } from 'vue-router'

export default [
  {
    path: '/',
    name: 'MainLayout',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'HomeView',
        component: () => import('../views/HomeView.vue'),
      },
      {
        path: 'island-timer',
        name: 'IslandTimerView',
        component: () => import('../views/IslandTimerView.vue'),
      },
      {
        path: 'cost-calculator',
        name: 'CostView',
        component: () => import('../views/CostView.vue'),
      },
      {
        path: 'items',
        name: 'ItemsView',
        component: () => import('../views/ItemsView.vue'),
      },
      {
        path: 'contact',
        name: 'ContactView',
        component: () => import('../views/ContactView.vue'),
      },
      {
        path: 'user',
        name: 'UserView',
        component: () => import('../views/UserView.vue'),
      },
    ],
  },
] as RouteRecordRaw[]
