<template>
  <router-link :to="`/stage/${stage.id}`" class="s-card" :style="{ '--accent': stage.accent, '--accent2': stage.accent2 }">
    <div class="top">
      <span class="no">{{ stage.module }}</span>
      <span class="score mono">{{ stage.score }} 分 · {{ stage.weight }}</span>
    </div>
    <h3>{{ stage.title }}</h3>
    <p class="sub">{{ stage.sub }}</p>
    <p class="tagline">{{ stage.tagline }}</p>
    <div class="chips">
      <span class="tag">{{ stage.minutes }} 分钟</span>
      <span class="tag">{{ stage.tasks.length }} 个任务</span>
      <span class="tag">{{ stage.toolchain.length }} 件工具</span>
    </div>
    <div class="go">查看阶段详解 <span>→</span></div>
  </router-link>
</template>

<script setup>
defineProps({ stage: { type: Object, required: true } })
</script>

<style scoped>
.s-card {
  position: relative;
  display: block;
  padding: 24px 22px 20px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.028), transparent 46%),
    var(--panel);
  color: var(--text);
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
}
.s-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
  opacity: 0.85;
}
.s-card::after {
  content: '';
  position: absolute;
  width: 200px;
  height: 200px;
  right: -70px;
  top: -80px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent) 0%, transparent 68%);
  opacity: 0.16;
  pointer-events: none;
}
.s-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 18px 44px -26px var(--accent);
  text-decoration: none;
}
.top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.no {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--accent);
  border: 1px solid currentColor;
  border-radius: 999px;
  padding: 2px 10px;
}
.score { font-size: 12.5px; color: var(--muted); }
h3 { font-size: 19px; margin: 14px 0 6px; line-height: 1.4; }
.sub { font-size: 12.5px; color: var(--accent); margin: 0; opacity: 0.92; }
.tagline { font-size: 13.5px; color: var(--muted); margin: 12px 0 16px; min-height: 44px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.go {
  margin-top: 18px;
  font-size: 13px;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
}
.s-card:hover .go span { transform: translateX(4px); }
.go span { transition: transform 0.2s ease; }
</style>
