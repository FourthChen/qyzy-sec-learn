<template>
  <article class="task" :style="{ '--accent': accent }">
    <header class="head">
      <div class="id">
        <span class="no mono">{{ task.no }}</span>
        <h3>{{ task.title }}</h3>
      </div>
      <span class="score mono">{{ task.score }} 分</span>
    </header>
    <p class="desc">{{ task.desc }}</p>

    <div class="points">
      <section v-for="(p, i) in task.points" :key="p.name" class="point">
        <div class="p-head">
          <span class="idx mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <h4>{{ p.name }}</h4>
        </div>
        <ul class="dots">
          <li v-for="d in p.detail" :key="d">{{ d }}</li>
        </ul>
        <p v-if="p.drill" class="drill"><span>练法</span>{{ p.drill }}</p>
      </section>
    </div>

    <div v-if="task.approach" class="approach">
      <h4>赛场上这么做</h4>
      <ol>
        <li v-for="a in task.approach" :key="a">{{ a }}</li>
      </ol>
    </div>
  </article>
</template>

<script setup>
defineProps({
  task: { type: Object, required: true },
  accent: { type: String, default: '#38bdf8' }
})
</script>

<style scoped>
.task {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 24px;
  background: var(--panel);
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 14px;
  border-bottom: 1px dashed var(--line);
  flex-wrap: wrap;
}
.id { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
.no {
  font-size: 12px;
  color: var(--accent);
  border: 1px solid currentColor;
  border-radius: 6px;
  padding: 2px 8px;
}
.head h3 { font-size: 19px; }
.score { font-size: 13px; color: var(--accent); font-weight: 700; }
.desc { color: var(--muted); font-size: 14px; margin: 14px 0 20px; }

.points { display: grid; gap: 18px; }
.point {
  border-left: 2px solid color-mix(in srgb, var(--accent) 45%, transparent);
  padding-left: 16px;
}
.p-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.idx { font-size: 12px; color: var(--accent); opacity: 0.75; }
.point h4 { font-size: 15px; }
.point ul.dots li { font-size: 13.5px; }
.drill {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--text);
  background: rgba(56, 189, 248, 0.07);
  border: 1px dashed var(--line-strong);
  border-radius: 10px;
  padding: 9px 12px;
}
.drill span {
  display: inline-block;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--accent);
  margin-right: 8px;
  letter-spacing: 0.08em;
}
.approach { margin-top: 20px; padding-top: 16px; border-top: 1px dashed var(--line); }
.approach h4 { font-size: 14px; color: var(--accent); margin-bottom: 8px; }
.approach ol { margin: 0; padding-left: 20px; }
.approach li { font-size: 13.5px; color: var(--muted); margin: 6px 0; }

@media (max-width: 680px) {
  .task { padding: 18px; }
  .head h3 { font-size: 17px; }
}
</style>
