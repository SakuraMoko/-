import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import Dashboard from '@/pages/Dashboard.vue'
import Analysis from '@/pages/Analysis.vue'
import KeywordInsight from '@/pages/KeywordInsight.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: Dashboard,
          meta: { title: '首页看板' },
        },
        {
          path: 'analysis',
          name: 'analysis',
          component: Analysis,
          meta: { title: '数据分析' },
        },
        {
          path: 'keywords',
          name: 'keywords',
          component: KeywordInsight,
          meta: { title: '关键词洞察' },
        },
      ],
    },
  ],
})

export default router
