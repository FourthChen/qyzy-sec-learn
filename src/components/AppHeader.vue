<template>
  <header class="hd">
    <div class="container hd-inner">
      <router-link to="/" class="brand" @click="open = false">
        <span class="mark">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M12 2l8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-4z" fill="none" stroke="currentColor" stroke-width="1.6"/>
            <path d="M8.6 12.2l2.4 2.4 4.4-4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="brand-text">
          <strong>庆职数信 · 备赛站</strong>
          <small>信息安全管理与评估</small>
        </span>
      </router-link>

      <nav class="nav" :class="{ open }">
        <router-link v-for="l in links" :key="l.to" :to="l.to" @click="open = false">{{ l.label }}</router-link>
      </nav>

      <button class="burger" :aria-expanded="open" aria-label="切换导航" @click="open = !open">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)

const links = [
  { to: '/', label: '总览' },
  { to: '/stage/s1', label: '阶段一' },
  { to: '/stage/s2', label: '阶段二' },
  { to: '/stage/s3', label: '阶段三' },
  { to: '/resources', label: '学习资源' },
  { to: '/plan', label: '备赛计划' },
  { to: '/policy', label: '政策激励' },
  { to: '/quiz', label: '自测' },
  { to: '/about', label: '关于' }
]
</script>

<style scoped>
.hd {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--line);
  background: rgba(5, 8, 15, 0.86);
  backdrop-filter: blur(14px);
}
.hd-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  height: 64px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  color: var(--text);
  text-decoration: none;
  flex-shrink: 0;
}
.brand:hover { text-decoration: none; }
.mark {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: var(--cyan);
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.32);
}
.brand-text { display: flex; flex-direction: column; line-height: 1.2; }
.brand-text strong { font-size: 15px; letter-spacing: 0.01em; }
.brand-text small { font-size: 11px; color: var(--dim); letter-spacing: 0.08em; }

.nav { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.nav a {
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  color: var(--muted);
  text-decoration: none;
  transition: all 0.18s ease;
  white-space: nowrap;
}
.nav a:hover { color: var(--text); background: rgba(56, 189, 248, 0.08); }
.nav a.router-link-exact-active {
  color: var(--cyan);
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.38);
  font-weight: 700;
  box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.06);
}

.burger {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 9px;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 9px;
  cursor: pointer;
}
.burger span { width: 18px; height: 2px; background: var(--muted); display: block; }

@media (max-width: 1080px) {
  .burger { display: flex; }
  .nav {
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 12px 16px 18px;
    background: rgba(8, 13, 24, 0.98);
    border-bottom: 1px solid var(--line);
    display: none;
  }
  .nav.open { display: flex; }
  .nav a { padding: 11px 12px; font-size: 14px; }
}
</style>
