<template>
  <div v-if="stage" class="page stage" :style="{ '--accent': stage.accent, '--accent2': stage.accent2 }">
    <div class="container">
      <!-- 头部 -->
      <div class="hero fade-up">
        <router-link to="/" class="back mono">← 返回总览</router-link>
        <div class="hero-top">
          <span class="module mono">{{ stage.module }}</span>
          <span class="meta mono">{{ stage.minutes }} 分钟 · {{ stage.score }} 分 · 权重 {{ stage.weight }}</span>
        </div>
        <h1>{{ stage.title }}</h1>
        <p class="sub">{{ stage.sub }}</p>
        <p class="tagline">{{ stage.tagline }}</p>
        <div class="hero-tags">
          <span class="tag">{{ stage.tasks.length }} 个任务</span>
          <span class="tag">{{ totalPoints }} 个知识点</span>
          <span class="tag">{{ stage.toolchain.length }} 件工具</span>
        </div>
      </div>

      <!-- 概览 + 提交物 -->
      <div class="two">
        <section class="card">
          <h2 class="h2">这一阶段在做什么</h2>
          <p class="body">{{ stage.overview }}</p>
        </section>
        <section class="card">
          <h2 class="h2">提交与评分要点</h2>
          <ul class="dots">
            <li v-for="d in stage.deliverables" :key="d">{{ d }}</li>
          </ul>
        </section>
      </div>

      <!-- 任务 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">Tasks</div>
          <h2>任务拆解</h2>
          <p>每个任务下面的知识点都是「能落到命令与工具上」的，配一条练法，照着做一遍比读三遍有用。</p>
        </div>
        <div class="tasks">
          <TaskBlock v-for="t in stage.tasks" :key="t.no" :task="t" :accent="stage.accent" />
        </div>
      </section>

      <!-- 工具 / 检查表 / 易错点 -->
      <section class="block">
        <div class="three">
          <div class="card">
            <h2 class="h2">工具链</h2>
            <ul class="clean tools">
              <li v-for="t in stage.toolchain" :key="t.name">
                <strong>{{ t.name }}</strong>
                <span>{{ t.use }}</span>
              </li>
            </ul>
          </div>
          <div class="card">
            <h2 class="h2">赛前检查表</h2>
            <ul class="clean checks">
              <li v-for="c in stage.checklist" :key="c">
                <span class="box" aria-hidden="true"></span>{{ c }}
              </li>
            </ul>
          </div>
          <div class="card warn">
            <h2 class="h2">高频失分点</h2>
            <ul class="dots">
              <li v-for="p in stage.pitfalls" :key="p">{{ p }}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 资源 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">Resources</div>
          <h2>本阶段学什么、去哪儿学</h2>
          <p>B 站条目用官方搜索链接，点开就是当前最新的相关视频列表；文档与靶场都是可直接访问的官方站点。</p>
        </div>

        <div class="kw">
          <a v-for="kw in stage.resourceKeywords" :key="kw" class="kw-item" :href="bili(kw)" target="_blank" rel="noopener noreferrer">
            <span class="bili">B站</span>{{ kw }}<span class="arrow">↗</span>
          </a>
        </div>

        <div v-if="stageResources.length" class="grid cols-3 res-grid">
          <ResourceCard v-for="r in stageResources" :key="r.id" :item="r" />
        </div>
      </section>

      <!-- 阶段切换 -->
      <nav class="switch">
        <router-link v-if="prev" :to="`/stage/${prev.id}`" class="sw">
          <span class="mono">← 上一阶段</span>
          <strong>{{ prev.title }}</strong>
        </router-link>
        <span v-else></span>
        <router-link v-if="next" :to="`/stage/${next.id}`" class="sw right">
          <span class="mono">下一阶段 →</span>
          <strong>{{ next.title }}</strong>
        </router-link>
        <router-link v-else to="/quiz" class="sw right">
          <span class="mono">全部学完 →</span>
          <strong>去做 30 道自测题</strong>
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TaskBlock from '../components/TaskBlock.vue'
import ResourceCard from '../components/ResourceCard.vue'
import { stages, getStage } from '../data/stages.js'
import { resources } from '../data/resources.js'

const route = useRoute()
const stage = computed(() => getStage(route.params.id))

const totalPoints = computed(() =>
  stage.value ? stage.value.tasks.reduce((n, t) => n + t.points.length, 0) : 0
)

const stageResources = computed(() =>
  stage.value ? resources.filter((r) => r.stage === stage.value.id) : []
)

const idx = computed(() => stages.findIndex((s) => s.id === route.params.id))
const prev = computed(() => (idx.value > 0 ? stages[idx.value - 1] : null))
const next = computed(() => (idx.value >= 0 && idx.value < stages.length - 1 ? stages[idx.value + 1] : null))

const bili = (kw) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(kw)}`
</script>

<style scoped>
.back { font-size: 12px; color: var(--dim); text-decoration: none; }
.back:hover { color: var(--accent); }

.hero {
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 28px;
  background:
    radial-gradient(600px 220px at 92% -30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%),
    var(--panel);
  margin-bottom: 22px;
}
.hero-top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin: 14px 0 12px; }
.module {
  font-size: 12px;
  color: var(--accent);
  border: 1px solid currentColor;
  border-radius: 999px;
  padding: 2px 12px;
  letter-spacing: 0.1em;
}
.meta { font-size: 12px; color: var(--muted); }
.hero h1 { font-size: 32px; letter-spacing: -0.02em; }
.sub { color: var(--accent); font-size: 13px; margin: 8px 0 0; }
.tagline { color: var(--muted); font-size: 15px; margin: 14px 0 0; max-width: 780px; }
.hero-tags { display: flex; gap: 8px; margin-top: 18px; flex-wrap: wrap; }

.two { display: grid; grid-template-columns: 1.15fr 1fr; gap: 18px; }
.h2 { font-size: 16px; margin-bottom: 12px; color: var(--text); }
.body { color: var(--muted); font-size: 14px; margin: 0; }
.two ul.dots li { font-size: 13.5px; }

.block { margin-top: 46px; }
.tasks { display: grid; gap: 18px; }
.three { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }

.tools li { padding: 10px 0; border-bottom: 1px dashed var(--line); display: flex; flex-direction: column; gap: 2px; }
.tools li:last-child { border-bottom: 0; }
.tools strong { font-size: 13.5px; }
.tools span { font-size: 12.5px; color: var(--muted); }

.checks li { display: flex; gap: 10px; align-items: flex-start; padding: 7px 0; font-size: 13px; color: var(--muted); }
.box {
  width: 14px; height: 14px; flex-shrink: 0; margin-top: 4px;
  border: 1px solid var(--line-strong); border-radius: 3px;
  background: rgba(52, 211, 153, 0.08);
}
.warn { border-color: rgba(251, 113, 133, 0.32); }
.warn .h2 { color: var(--rose); }
.warn ul.dots li { font-size: 13px; }

.kw { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.kw-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(251, 113, 133, 0.06);
  color: var(--text);
  font-size: 13px;
  text-decoration: none;
  transition: all 0.18s ease;
}
.kw-item:hover { border-color: var(--rose); text-decoration: none; transform: translateY(-1px); }
.bili { font-family: var(--mono); font-size: 10.5px; color: var(--rose); border: 1px solid rgba(251, 113, 133, 0.45); border-radius: 5px; padding: 0 5px; }
.arrow { color: var(--dim); font-size: 12px; }
.res-grid { margin-top: 4px; }

.switch { display: flex; justify-content: space-between; gap: 14px; margin-top: 46px; }
.sw {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  color: var(--text);
  text-decoration: none;
  background: var(--panel);
  transition: all 0.2s ease;
}
.sw:hover { border-color: var(--accent); text-decoration: none; transform: translateY(-2px); }
.sw.right { text-align: right; align-items: flex-end; }
.sw .mono { font-size: 11px; color: var(--accent); }
.sw strong { font-size: 14px; }

@media (max-width: 980px) {
  .two, .three { grid-template-columns: 1fr; }
  .hero h1 { font-size: 25px; }
}
@media (max-width: 680px) {
  .hero { padding: 20px; }
  .switch { flex-direction: column; }
}
</style>
