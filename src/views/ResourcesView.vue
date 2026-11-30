<template>
  <div class="page">
    <div class="container">
      <div class="section-head fade-up">
        <div class="eyebrow">Resource Library</div>
        <h2>学习资源库</h2>
        <p>
          共 {{ resources.length }} 条，按赛段和类型筛选。B 站条目都指向官方搜索页而不是某个具体视频，
          这样不会因为视频下架而失效；文档、靶场、工具都是可以直接访问的官方站点。
        </p>
      </div>

      <!-- 搜索 -->
      <div class="toolbar">
        <div class="search">
          <span class="icon" aria-hidden="true">⌕</span>
          <input v-model="kw" type="search" placeholder="搜关键词：Volatility / SQL注入 / 等保 / WAF …" />
          <button v-if="kw" class="clear" @click="kw = ''" aria-label="清空">×</button>
        </div>
        <div class="count mono">{{ filtered.length }} / {{ resources.length }}</div>
      </div>

      <!-- 筛选 -->
      <div class="filters">
        <div class="f-row">
          <span class="f-label mono">赛段</span>
          <button
            v-for="s in stageFilters"
            :key="s.id"
            class="chip"
            :class="{ on: stage === s.id }"
            @click="stage = s.id"
          >{{ s.label }}</button>
        </div>
        <div class="f-row">
          <span class="f-label mono">类型</span>
          <button
            v-for="k in kinds"
            :key="k.id"
            class="chip"
            :class="{ on: kind === k.id }"
            @click="kind = k.id"
          >{{ k.label }}</button>
        </div>
      </div>

      <div v-if="filtered.length" class="grid cols-3 list">
        <ResourceCard v-for="r in filtered" :key="r.id" :item="r" />
      </div>
      <div v-else class="empty card">
        <p>没有匹配的资源，换个关键词或把筛选条件改为「全部」。</p>
        <button class="btn" @click="reset">重置筛选</button>
      </div>

      <div class="tip card">
        <h3>怎么用这些资源</h3>
        <ol>
          <li>先按赛段筛，把本阶段的 6–8 条过一遍，挑 2 条主线视频系统看，其余当查阅。</li>
          <li>视频只负责建立概念，真正记住靠动手：每个知识点在靶场或模拟器上至少做一遍。</li>
          <li>文档类资源用来核对命令与参数，赛场上以设备实际语法和官方手册为准。</li>
          <li>社区文章按需搜，不要从头刷，带着问题去找答案效率最高。</li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import ResourceCard from '../components/ResourceCard.vue'
import { resources, kinds, stageFilters } from '../data/resources.js'

const kw = ref('')
const stage = ref('all')
const kind = ref('all')

const filtered = computed(() => {
  const q = kw.value.trim().toLowerCase()
  return resources.filter((r) => {
    if (stage.value !== 'all' && r.stage !== stage.value) return false
    if (kind.value !== 'all' && r.kind !== kind.value) return false
    if (!q) return true
    const hay = [r.title, r.desc, r.tags.join(' '), r.kind].join(' ').toLowerCase()
    return hay.includes(q)
  })
})

function reset() {
  kw.value = ''
  stage.value = 'all'
  kind.value = 'all'
}
</script>

<style scoped>
.toolbar { display: flex; align-items: center; gap: 16px; margin: 22px 0 16px; flex-wrap: wrap; }
.search {
  position: relative;
  flex: 1;
  min-width: 260px;
  display: flex;
  align-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(13, 20, 34, 0.9);
  padding: 0 12px;
}
.search .icon { color: var(--dim); font-size: 17px; margin-right: 8px; }
.search input {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--text);
  font-size: 14px;
  padding: 12px 0;
  outline: none;
  font-family: var(--font);
}
.search input::placeholder { color: var(--dim); }
.clear { border: 0; background: transparent; color: var(--muted); font-size: 18px; cursor: pointer; padding: 0 4px; }
.count { font-size: 12.5px; color: var(--muted); }

.filters { display: grid; gap: 10px; margin-bottom: 24px; }
.f-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.f-label { font-size: 11.5px; color: var(--dim); letter-spacing: 0.1em; width: 34px; }
.chip {
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--muted);
  font-size: 13px;
  font-family: var(--font);
  cursor: pointer;
  transition: all 0.16s ease;
}
.chip:hover { color: var(--text); border-color: var(--line-strong); }
.chip.on {
  color: #06111f;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  border-color: transparent;
  font-weight: 700;
}

.list { margin-top: 4px; }

.empty { text-align: center; padding: 46px 20px; }
.empty p { color: var(--muted); margin: 0 0 16px; }

.tip { margin-top: 40px; }
.tip h3 { font-size: 16px; margin-bottom: 10px; }
.tip ol { margin: 0; padding-left: 20px; color: var(--muted); font-size: 13.5px; }
.tip li { margin: 7px 0; }
</style>
