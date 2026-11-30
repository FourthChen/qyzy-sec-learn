<template>
  <div class="page">
    <div class="container">
      <div class="section-head fade-up">
        <div class="eyebrow">12-Week Plan</div>
        <h2>备赛计划</h2>
        <p>
          总周期 {{ planMeta.total }}，每周一个主题，每周有明确产出与验收标准。
          计划是给团队用的：谁负责哪块、什么时候必须能拿出来演示，写清楚比写多更重要。
        </p>
      </div>

      <div class="notice card">
        <strong>压缩方案</strong>
        <p>{{ planMeta.sprint }}</p>
      </div>

      <!-- 每周节奏 -->
      <section class="block">
        <h2 class="h2">一周节奏</h2>
        <div class="rhythm">
          <div v-for="r in planMeta.rhythm" :key="r.time" class="card r-item">
            <span class="mono r-time">{{ r.time }}</span>
            <p>{{ r.task }}</p>
          </div>
        </div>
      </section>

      <!-- 12 周 -->
      <section class="block">
        <h2 class="h2">12 周周计划</h2>
        <div class="weeks">
          <article v-for="w in weeks" :key="w.no" class="week card" :class="`p-${w.phase}`">
            <div class="w-left">
              <div class="w-no mono">W{{ String(w.no).padStart(2, '0') }}</div>
              <div class="w-line"></div>
            </div>
            <div class="w-body">
              <div class="w-head">
                <h3>{{ w.title }}</h3>
                <span class="phase-tag">{{ phaseLabel(w.phase) }}</span>
              </div>
              <p class="goal"><span>目标</span>{{ w.goal }}</p>
              <ul class="dots">
                <li v-for="it in w.items" :key="it">{{ it }}</li>
              </ul>
              <div class="w-foot">
                <div><span class="mono lab">产出</span>{{ w.deliver }}</div>
                <div><span class="mono lab">验收</span>{{ w.check }}</div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 分工 -->
      <section class="block">
        <h2 class="h2">团队分工（3 人一队）</h2>
        <p class="muted small">正式赛项是 3 人团体赛。分工要在模拟赛里验证：一个人倒下，另外两个要能顶上去。</p>
        <div class="grid cols-2 roles">
          <div v-for="r in roles" :key="r.role" class="card">
            <h4>{{ r.role }}</h4>
            <p>{{ r.duty }}</p>
          </div>
        </div>
      </section>

      <!-- 赛前一周 -->
      <section class="block">
        <h2 class="h2">赛前一周到赛后</h2>
        <div class="race">
          <div v-for="d in raceWeek" :key="d.day" class="race-item">
            <span class="mono day">{{ d.day }}</span>
            <p>{{ d.task }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { planMeta, weeks, raceWeek, roles } from '../data/plan.js'

const PHASE = {
  base: '地基',
  s1: '阶段一',
  s2: '阶段二',
  s3: '阶段三',
  theory: '理论',
  mock: '模拟'
}
const phaseLabel = (p) => PHASE[p] || p
</script>

<style scoped>
.h2 { font-size: 19px; margin-bottom: 14px; }
.block { margin-top: 42px; }
.small { font-size: 13px; margin: -6px 0 16px; }

.notice {
  margin-top: 20px;
  border-left: 3px solid var(--amber);
  padding: 16px 20px;
  background: rgba(251, 191, 36, 0.05);
}
.notice strong { font-size: 13px; color: var(--amber); }
.notice p { margin: 6px 0 0; font-size: 13.5px; color: var(--muted); }

.rhythm { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
.r-item { padding: 14px; }
.r-time { font-size: 11.5px; color: var(--cyan); }
.r-item p { margin: 7px 0 0; font-size: 12.5px; color: var(--muted); }

.weeks { display: grid; gap: 14px; }
.week { display: grid; grid-template-columns: 62px 1fr; gap: 16px; padding: 20px; }
.w-left { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.w-no {
  font-size: 13px;
  color: var(--cyan);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  padding: 4px 8px;
  background: rgba(56, 189, 248, 0.08);
}
.w-line { flex: 1; width: 1px; background: linear-gradient(var(--line-strong), transparent); }
.w-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.w-head h3 { font-size: 17px; }
.phase-tag {
  font-family: var(--mono);
  font-size: 11px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--muted);
}
.p-s1 .phase-tag { color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); }
.p-s2 .phase-tag { color: #a78bfa; border-color: rgba(167, 139, 250, 0.4); }
.p-s3 .phase-tag { color: #34d399; border-color: rgba(52, 211, 153, 0.4); }
.p-theory .phase-tag { color: #fbbf24; border-color: rgba(251, 191, 36, 0.4); }
.p-mock .phase-tag { color: #fb7185; border-color: rgba(251, 113, 133, 0.4); }

.goal { font-size: 13.5px; color: var(--muted); margin: 10px 0; }
.goal span, .lab {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--cyan);
  margin-right: 8px;
  letter-spacing: 0.08em;
}
.w-body ul.dots li { font-size: 13px; }
.w-foot {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: var(--text);
}
.w-foot .lab { color: var(--green); }

.roles .card h4 { font-size: 15px; }
.roles .card p { margin: 8px 0 0; font-size: 13px; color: var(--muted); }

.race { display: grid; gap: 0; border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
.race-item {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--panel);
}
.race-item:last-child { border-bottom: 0; }
.race-item .day { font-size: 12px; color: var(--amber); }
.race-item p { margin: 0; font-size: 13.5px; color: var(--muted); }

@media (max-width: 980px) {
  .rhythm { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  .week { grid-template-columns: 1fr; }
  .w-left { flex-direction: row; }
  .w-line { display: none; }
  .rhythm { grid-template-columns: 1fr; }
  .race-item { grid-template-columns: 1fr; gap: 4px; }
}
</style>
