import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import StageView from '../views/StageView.vue'
import ResourcesView from '../views/ResourcesView.vue'
import PlanView from '../views/PlanView.vue'
import PolicyView from '../views/PolicyView.vue'
import QuizView from '../views/QuizView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: '总览' } },
  { path: '/stage/:id', name: 'stage', component: StageView, meta: { title: '赛段详解' } },
  { path: '/resources', name: 'resources', component: ResourcesView, meta: { title: '学习资源' } },
  { path: '/plan', name: 'plan', component: PlanView, meta: { title: '备赛计划' } },
  { path: '/policy', name: 'policy', component: PolicyView, meta: { title: '政策与激励' } },
  { path: '/quiz', name: 'quiz', component: QuizView, meta: { title: '自测' } },
  { path: '/about', name: 'about', component: AboutView, meta: { title: '关于' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

// hash 模式：GitHub Pages 静态托管不需要 404.html 回退配置
const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const base = '庆职数信 · 信息安全管理与评估备赛站'
  document.title = to.meta?.title ? `${to.meta.title} | ${base}` : base
})

export default router
