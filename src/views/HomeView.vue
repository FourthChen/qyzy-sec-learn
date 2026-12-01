<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy fade-up">
          <div class="eyebrow mono">甘肃省职业院校技能大赛 · 电子与信息大类 · 高职组团体赛</div>
          <h1>
            信息安全管理与评估<br />
            <span class="grad">三阶段备赛学习站</span>
          </h1>
          <p class="lead">
            庆阳职业技术学院 数字信息系。把赛项的三个模块拆成可执行的考点、可练的靶场、可查的资源：
            从设备配置到应急取证，再到渗透与理论，一条线走完。
          </p>
          <div class="cta">
            <router-link to="/stage/s1" class="btn primary">从阶段一开始 →</router-link>
            <router-link to="/resources" class="btn">学习资源库</router-link>
            <router-link to="/quiz" class="btn ghost">先做 30 道自测</router-link>
          </div>
          <div class="hero-stats">
            <div><b>1000</b><span>总分</span></div>
            <div><b>3</b><span>模块</span></div>
            <div><b>180'</b><span>每模块限时</span></div>
            <div><b>3</b><span>人一队</span></div>
          </div>
        </div>

        <div class="hero-panel fade-up">
          <div class="panel-head">
            <span class="dot"></span>
            <span class="mono">competition.modules</span>
          </div>
          <div v-for="m in compInfo.modules" :key="m.no" class="mod-row">
            <div class="mod-no">{{ m.no }}</div>
            <div class="mod-body">
              <div class="mod-name">{{ m.name }}</div>
              <div class="mod-meta mono">{{ m.time }} · 权重 {{ m.weight }}</div>
            </div>
            <div class="mod-score mono">{{ m.score }}</div>
          </div>
          <div class="panel-foot mono">total = {{ compInfo.total }} 分</div>
        </div>
      </div>
    </section>

    <!-- 免试专升本激励条 -->
    <section class="container block">
      <router-link to="/policy" class="boost">
        <div class="boost-main">
          <span class="boost-badge">政策红利</span>
          <h2>省二以上，免试专升本</h2>
          <p>
            获得甘肃省职业院校学生技能大赛个人或团体二等奖及以上的应届毕业生，
            可免于参加全省统一文化课考试，直接申请本科院校的专业能力测试。
            一次备赛，一条看得见的升学通道。
          </p>
        </div>
        <div class="boost-go">
          <span>查看政策详情 · 联系老师</span>
          <span class="arrow">→</span>
        </div>
      </router-link>
    </section>

    <!-- 三阶段 -->
    <section class="container block">
      <div class="section-head">
        <div class="eyebrow">Three Stages</div>
        <h2>三个阶段，六项核心能力</h2>
        <p>赛项按「防御 → 溯源 → 攻击」递进组织。每一阶段的失分逻辑不同：阶段一输在漏配与文档，阶段二输在工具不熟与答题不规范，阶段三输在广度与时间分配。</p>
      </div>
      <div class="grid cols-3">
        <StageCard v-for="s in stages" :key="s.id" :stage="s" />
      </div>
    </section>

    <!-- 核心能力 -->
    <section class="container block">
      <div class="abilities card">
        <div class="ab-left">
          <div class="eyebrow">Core Abilities</div>
          <h2>赛项到底在考什么</h2>
          <p class="muted">
            规程明确的目标是：安全网络组建、按等级保护要求加固、安全架构设计、渗透测试与攻防实战，
            再叠加团队协作与文档规范。换句话说——会配、会查、会打、会写。
          </p>
          <router-link to="/plan" class="btn" style="margin-top: 14px">看 12 周备赛计划 →</router-link>
        </div>
        <ul class="ab-list">
          <li v-for="(c, i) in compInfo.core" :key="c">
            <span class="mono">{{ String(i + 1).padStart(2, '0') }}</span>{{ c }}
          </li>
        </ul>
      </div>
    </section>

    <!-- 每周节奏 -->
    <section class="container block">
      <div class="section-head">
        <div class="eyebrow">Weekly Rhythm</div>
        <h2>一周怎么练</h2>
        <p>备赛不是每天从零开始学新东西，而是把三阶段拆进一周的固定节奏里，周末用整块时间做综合模拟。</p>
      </div>
      <div class="rhythm">
        <div v-for="r in planMeta.rhythm" :key="r.time" class="r-item card">
          <span class="r-time mono">{{ r.time }}</span>
          <p>{{ r.task }}</p>
        </div>
      </div>
    </section>

    <!-- 资源速览 -->
    <section class="container block">
      <div class="section-head">
        <div class="eyebrow">Start Here</div>
        <h2>三条入口，任选一条开始</h2>
      </div>
      <div class="grid cols-4 entry">
        <router-link to="/resources" class="entry-card card">
          <span class="ico">01</span>
          <h3>按资源学</h3>
          <p>B 站视频 + 官方文档 + 靶场，按赛段与类型筛选，先看再练。</p>
        </router-link>
        <router-link to="/stage/s2" class="entry-card card">
          <span class="ico">02</span>
          <h3>按考点补</h3>
          <p>直接进阶段详情，看任务拆分、知识点清单、工具与易错点。</p>
        </router-link>
        <router-link to="/quiz" class="entry-card card">
          <span class="ico">03</span>
          <h3>先测再学</h3>
          <p>30 道覆盖三阶段与法规的自测题，先摸清自己缺哪一块。</p>
        </router-link>
        <router-link to="/policy" class="entry-card card">
          <span class="ico">04</span>
          <h3>看政策激励</h3>
          <p>免试专升本说明、甘肃与庆阳政策、学院口号目标与联系方式。</p>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import StageCard from '../components/StageCard.vue'
import { stages, compInfo } from '../data/stages.js'
import { planMeta } from '../data/plan.js'
</script>

<style scoped>
/* Hero */
.hero { padding: 56px 0 24px; position: relative; overflow: hidden; }
.hero-inner {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 44px;
  align-items: center;
}
.eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  color: var(--cyan);
  text-transform: uppercase;
}
h1 { font-size: 46px; margin: 16px 0 18px; letter-spacing: -0.02em; }
.grad {
  background: linear-gradient(100deg, #38bdf8 8%, #a78bfa 52%, #34d399 92%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.lead { color: var(--muted); font-size: 15.5px; max-width: 620px; margin: 0; }
.cta { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0 0; }
.hero-stats {
  display: flex;
  gap: 30px;
  margin-top: 34px;
  padding-top: 22px;
  border-top: 1px dashed var(--line);
  flex-wrap: wrap;
}
.hero-stats div { display: flex; flex-direction: column; }
.hero-stats b { font-size: 26px; font-family: var(--mono); color: var(--text); line-height: 1.1; }
.hero-stats span { font-size: 12px; color: var(--dim); letter-spacing: 0.06em; }

/* Panel */
.hero-panel {
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(8, 13, 24, 0.92));
  padding: 18px;
  box-shadow: 0 26px 60px -40px rgba(56, 189, 248, 0.9);
  font-size: 13px;
}
.panel-head {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--dim);
  font-size: 11.5px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  letter-spacing: 0.1em;
}
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); box-shadow: 0 0 10px var(--green); }
.mod-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px dashed rgba(90, 130, 190, 0.16);
}
.mod-no {
  width: 26px; height: 26px; flex-shrink: 0;
  display: grid; place-items: center;
  border-radius: 8px;
  background: rgba(56, 189, 248, 0.12);
  color: var(--cyan);
  font-size: 12px;
  font-family: var(--mono);
}
.mod-body { flex: 1; min-width: 0; }
.mod-name { font-size: 13px; line-height: 1.4; }
.mod-meta { font-size: 11px; color: var(--dim); margin-top: 3px; }
.mod-score { font-size: 17px; color: var(--cyan); font-weight: 700; }
.panel-foot { padding-top: 12px; font-size: 11.5px; color: var(--dim); text-align: right; }

/* Blocks */
.block { margin-top: 56px; }

/* 免试专升本激励条 */
.boost {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding: 24px 28px;
  border-radius: 16px;
  border: 1px solid rgba(52, 211, 153, 0.34);
  background:
    radial-gradient(560px 200px at 4% -30%, rgba(52, 211, 153, 0.18), transparent 72%),
    linear-gradient(90deg, rgba(52, 211, 153, 0.12), rgba(56, 189, 248, 0.06));
  color: var(--text);
  text-decoration: none;
  transition: all 0.22s ease;
}
.boost:hover {
  border-color: rgba(52, 211, 153, 0.6);
  transform: translateY(-2px);
  text-decoration: none;
  box-shadow: 0 18px 40px -28px var(--green);
}
.boost-badge {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--green);
  border: 1px solid rgba(52, 211, 153, 0.5);
  border-radius: 999px;
  padding: 2px 10px;
}
.boost-main h2 { font-size: 23px; margin: 10px 0 8px; }
.boost-main p { margin: 0; color: var(--muted); font-size: 13.5px; max-width: 640px; }
.boost-go {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--green);
  white-space: nowrap;
}
.boost-go .arrow { transition: transform 0.2s ease; }
.boost:hover .boost-go .arrow { transform: translateX(4px); }

@media (max-width: 680px) {
  .boost { padding: 20px; }
  .boost-main h2 { font-size: 20px; }
}

/* Abilities */
.abilities { display: grid; grid-template-columns: 1fr 1fr; gap: 34px; padding: 30px; }
.abilities h2 { font-size: 24px; margin: 10px 0 12px; }
.ab-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; align-content: start; }
.ab-list li {
  display: flex;
  gap: 12px;
  align-items: baseline;
  font-size: 14px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.04);
}
.ab-list .mono { color: var(--cyan); font-size: 11.5px; }

/* Rhythm */
.rhythm { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; }
.r-item { padding: 16px; }
.r-time { font-size: 11.5px; color: var(--cyan); letter-spacing: 0.06em; }
.r-item p { margin: 8px 0 0; font-size: 13px; color: var(--muted); }

/* Entry */
.entry-card { display: block; color: var(--text); text-decoration: none; padding: 24px; }
.entry-card:hover { text-decoration: none; }
.ico {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--cyan);
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  padding: 2px 8px;
}
.entry-card h3 { font-size: 17px; margin: 14px 0 8px; }
.entry-card p { margin: 0; font-size: 13.5px; color: var(--muted); }

@media (max-width: 980px) {
  .hero-inner { grid-template-columns: 1fr; gap: 30px; }
  h1 { font-size: 34px; }
  .abilities { grid-template-columns: 1fr; }
  .rhythm { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  h1 { font-size: 28px; }
  .hero { padding: 32px 0 12px; }
  .hero-stats { gap: 20px; }
  .block { margin-top: 40px; }
  .rhythm { grid-template-columns: 1fr; }
}
</style>
