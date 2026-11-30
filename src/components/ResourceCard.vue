<template>
  <a :href="item.url" target="_blank" rel="noopener noreferrer" class="res" :class="`k-${item.kind}`">
    <div class="head">
      <span class="kind">{{ kindLabel }}</span>
      <span class="ext" aria-hidden="true">↗</span>
    </div>
    <h4>{{ item.title }}</h4>
    <p>{{ item.desc }}</p>
    <div class="tags">
      <span v-for="t in item.tags" :key="t" class="tag">#{{ t }}</span>
    </div>
  </a>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ item: { type: Object, required: true } })

const MAP = {
  bilibili: 'B 站视频',
  doc: '官方文档',
  lab: '靶场练习',
  tool: '工具',
  blog: '社区博客',
  law: '法规标准'
}
const kindLabel = computed(() => MAP[props.item.kind] || props.item.kind)
</script>

<style scoped>
.res {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--panel);
  color: var(--text);
  text-decoration: none;
  transition: all 0.2s ease;
  height: 100%;
}
.res:hover {
  transform: translateY(-3px);
  border-color: var(--line-strong);
  box-shadow: 0 14px 32px -22px rgba(56, 189, 248, 0.65);
  text-decoration: none;
}
.head { display: flex; justify-content: space-between; align-items: center; }
.kind {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--muted);
}
.k-bilibili .kind { color: #fb7185; border-color: rgba(251, 113, 133, 0.4); background: rgba(251, 113, 133, 0.08); }
.k-doc .kind { color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); background: rgba(56, 189, 248, 0.08); }
.k-lab .kind { color: #34d399; border-color: rgba(52, 211, 153, 0.4); background: rgba(52, 211, 153, 0.08); }
.k-tool .kind { color: #a78bfa; border-color: rgba(167, 139, 250, 0.4); background: rgba(167, 139, 250, 0.08); }
.k-blog .kind { color: #fbbf24; border-color: rgba(251, 191, 36, 0.4); background: rgba(251, 191, 36, 0.08); }
.k-law .kind { color: #94a3b8; border-color: rgba(148, 163, 184, 0.4); background: rgba(148, 163, 184, 0.08); }
.ext { color: var(--dim); font-size: 14px; }
h4 { font-size: 15px; line-height: 1.45; }
p { margin: 0; font-size: 13px; color: var(--muted); flex: 1; }
.tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.tags .tag { font-size: 11px; }
</style>
