<template>
  <div class="page policy">
    <div class="container">
      <!-- 激励头部 -->
      <section class="hero fade-up">
        <div class="hero-copy">
          <span class="eyebrow">Policy & Incentive</span>
          <h1>{{ incentive.title }}</h1>
          <p class="headline">{{ incentive.headline }}</p>
          <p class="desc">{{ incentive.desc }}</p>
          <div class="keypoints">
            <div v-for="k in incentive.keyPoints" :key="k.label" class="kp">
              <span class="kp-label">{{ k.label }}</span>
              <span class="kp-value">{{ k.value }}</span>
            </div>
          </div>
          <p class="notice">
            <span class="i-warn">※</span>{{ incentive.notice }}
          </p>
        </div>
        <div class="hero-badge">
          <div class="seal">
            <span class="seal-top">省赛</span>
            <span class="seal-mid">二等</span>
            <span class="seal-bot">以上</span>
          </div>
          <div class="seal-text">
            <strong>免试专升本</strong>
            <p>免全省统一文化课考试</p>
            <p class="dim">参加本科院校专业能力测试</p>
          </div>
        </div>
      </section>

      <!-- 号召 -->
      <section class="callout card">
        <div class="call-left">
          <h2>{{ call.title }}</h2>
          <p class="lead">{{ call.lead }}</p>
          <p class="text">{{ call.text }}</p>
          <div class="call-items">
            <div v-for="it in call.items" :key="it.icon" class="call-item">
              <span class="ci-icon">{{ it.icon }}</span>
              <p>{{ it.text }}</p>
            </div>
          </div>
          <p class="closing">{{ call.closing }}</p>
        </div>
      </section>

      <!-- 政策：甘肃省 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">Gansu Province</div>
          <h2>甘肃省政策</h2>
          <p>省级层面的赛事制度、升学通道与技能人才激励，是备赛最核心的政策依据。</p>
        </div>
        <div class="grid cols-2 pol-grid">
          <article v-for="p in policies.province" :key="p.title" class="card pol">
            <div class="pol-head">
              <span class="pol-tag">{{ p.tag }}</span>
              <h3>{{ p.title }}</h3>
            </div>
            <p class="pol-doc mono">{{ p.doc }}</p>
            <ul class="dots">
              <li v-for="d in p.detail" :key="d">{{ d }}</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 政策：庆阳市 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">Qingyang City</div>
          <h2>庆阳市政策</h2>
          <p>庆阳市在技能补贴、人才培养补助与产业机遇上的支持，为技能成才提供实打实的保障。</p>
        </div>
        <div class="grid cols-2 pol-grid">
          <article v-for="p in policies.city" :key="p.title" class="card pol">
            <div class="pol-head">
              <span class="pol-tag">{{ p.tag }}</span>
              <h3>{{ p.title }}</h3>
            </div>
            <p class="pol-doc mono">{{ p.doc }}</p>
            <ul class="dots">
              <li v-for="d in p.detail" :key="d">{{ d }}</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 学院口号目标 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">School Vision</div>
          <h2>{{ school.name }} · 技能大赛口号与目标</h2>
          <p>学院对技能大赛的总体定位，是每一位备赛同学应当明了的方向。</p>
        </div>

        <div class="card motto-card">
          <div class="motto-main">
            <span class="m-label">校训</span>
            <strong>{{ school.motto }}</strong>
          </div>
          <div class="ethos">
            <div v-for="e in school.ethos" :key="e.label" class="ethos-item">
              <span class="e-label">{{ e.label }}</span>
              <span class="e-text">{{ e.text }}</span>
            </div>
          </div>
          <p class="philosophy"><span>办学理念</span>{{ school.philosophy }}</p>
          <p class="vision"><span>发展目标</span>{{ school.vision }}</p>
        </div>

        <div class="grid cols-2 slogan-grid">
          <article v-for="s in school.slogans" :key="s.title" class="card slogan">
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </article>
        </div>

        <div v-if="school.honors.length" class="honors card">
          <span class="h-label">学院荣誉</span>
          <div class="h-list">
            <span v-for="h in school.honors" :key="h" class="h-item">★ {{ h }}</span>
          </div>
        </div>
      </section>

      <!-- 联系方式 -->
      <section class="block">
        <div class="section-head">
          <div class="eyebrow">Contact</div>
          <h2>{{ contact.title }}</h2>
        </div>

        <div class="contact-wrap">
          <div class="qr-card card">
            <div class="qr-frame">
              <img :src="contact.wechat" :alt="contact.wechatLabel" decoding="async" />
            </div>
            <p class="qr-caption">{{ contact.wechatLabel }}</p>
            <p class="qr-note">{{ contact.note }}</p>
          </div>

          <div class="contact-side card">
            <h3>咨询前，请先了解</h3>
            <ul class="dots">
              <li v-for="t in contact.tips" :key="t">{{ t }}</li>
            </ul>
            <div class="quick">
              <router-link to="/plan" class="btn">查看备赛计划</router-link>
              <router-link to="/resources" class="btn ghost">进入学习资源</router-link>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { incentive, policies, school, call, contact } from '../data/policy.js'
</script>

<style scoped>
/* 激励头部 */
.hero {
  display: grid;
  grid-template-columns: 1.6fr 0.7fr;
  gap: 32px;
  align-items: center;
  padding: 34px;
  border: 1px solid rgba(52, 211, 153, 0.3);
  border-radius: 18px;
  background:
    radial-gradient(620px 240px at 88% -40%, rgba(52, 211, 153, 0.2), transparent 72%),
    var(--panel);
}
.eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.16em;
  color: var(--green);
  text-transform: uppercase;
}
.hero h1 {
  font-size: 40px;
  margin: 14px 0 10px;
  background: linear-gradient(100deg, #34d399, #a7f3d0 52%, #38bdf8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.headline { color: var(--green); font-size: 15px; margin: 0; }
.desc { color: var(--muted); font-size: 14.5px; margin: 14px 0 0; max-width: 660px; }
.keypoints {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 22px;
}
.kp {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(52, 211, 153, 0.06);
}
.kp-label { font-size: 11.5px; color: var(--dim); }
.kp-value { font-size: 13.5px; color: var(--text); }
.notice {
  margin: 18px 0 0;
  font-size: 12.5px;
  color: var(--dim);
  display: flex;
  gap: 6px;
}
.i-warn { color: var(--amber); }

.hero-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px 20px;
  border: 1px dashed rgba(52, 211, 153, 0.45);
  border-radius: 16px;
  background: rgba(5, 20, 16, 0.6);
}
.seal {
  width: 118px;
  height: 118px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--green);
  border: 3px solid rgba(52, 211, 153, 0.7);
  background: radial-gradient(circle at 50% 40%, rgba(52, 211, 153, 0.14), transparent 70%);
  box-shadow: 0 0 40px -16px var(--green), inset 0 0 22px -12px var(--green);
}
.seal span { font-family: var(--mono); letter-spacing: 0.06em; }
.seal-top { font-size: 14px; }
.seal-mid { font-size: 30px; font-weight: 800; }
.seal-bot { font-size: 14px; }
.seal-text { text-align: center; }
.seal-text strong { display: block; font-size: 15px; color: var(--green); }
.seal-text p { margin: 4px 0 0; font-size: 12px; color: var(--muted); }
.seal-text .dim { color: var(--dim); font-size: 11.5px; }

/* 号召 */
.callout {
  margin-top: 22px;
  border-left: 3px solid var(--green);
  background: linear-gradient(90deg, rgba(52, 211, 153, 0.09), rgba(56, 189, 248, 0.04));
}
.callout h2 { font-size: 26px; }
.lead { color: var(--green); font-size: 15px; margin: 10px 0 0; font-weight: 600; }
.text { color: var(--muted); font-size: 14.5px; margin: 12px 0 0; max-width: 780px; }
.call-items { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 20px; }
.call-item {
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
}
.ci-icon {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  color: #052e1f;
  background: linear-gradient(135deg, #34d399, #38bdf8);
  border-radius: 999px;
  padding: 2px 12px;
  margin-bottom: 9px;
}
.call-item p { margin: 0; font-size: 13px; color: var(--muted); }
.closing {
  margin: 20px 0 0;
  font-size: 14.5px;
  color: var(--text);
  font-weight: 600;
  padding-top: 16px;
  border-top: 1px dashed var(--line);
}

/* 政策 */
.block { margin-top: 46px; }
.pol-grid { align-items: start; }
.pol { padding: 22px; }
.pol-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.pol-tag {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--cyan);
  border: 1px solid rgba(56, 189, 248, 0.45);
  border-radius: 6px;
  padding: 2px 8px;
}
.pol-head h3 { font-size: 16px; }
.pol-doc { font-size: 11.5px; color: var(--dim); margin: 0 0 12px; }
.pol ul.dots li { font-size: 13.5px; }

/* 学院 */
.motto-card { display: grid; gap: 16px; padding: 26px; }
.motto-main { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.m-label {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--green);
  border: 1px solid rgba(52, 211, 153, 0.45);
  border-radius: 6px;
  padding: 2px 8px;
}
.motto-main strong { font-size: 24px; letter-spacing: 0.06em; }
.ethos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.ethos-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.04);
}
.e-label { font-size: 11.5px; color: var(--cyan); }
.e-text { font-size: 14px; }
.philosophy, .vision { margin: 0; font-size: 14px; color: var(--muted); display: flex; gap: 10px; flex-wrap: wrap; }
.philosophy span, .vision span {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--amber);
  border: 1px solid rgba(251, 191, 36, 0.4);
  border-radius: 6px;
  padding: 2px 8px;
  flex-shrink: 0;
}

.slogan-grid { margin-top: 16px; align-items: start; }
.slogan { padding: 20px; }
.slogan h3 { font-size: 15.5px; color: var(--green); margin-bottom: 9px; }
.slogan p { margin: 0; font-size: 13.5px; color: var(--muted); }

.honors {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}
.h-label { font-size: 12px; color: var(--dim); font-family: var(--mono); }
.h-list { display: flex; flex-wrap: wrap; gap: 8px; }
.h-item { font-size: 12.5px; color: var(--text); border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px; background: rgba(52, 211, 153, 0.06); }

/* 联系方式 */
.contact-wrap { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 20px; align-items: start; }
.qr-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 26px 20px;
}
.qr-frame {
  width: 190px;
  height: 190px;
  padding: 10px;
  border-radius: 16px;
  background: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 18px 40px -24px rgba(52, 211, 153, 0.8);
}
.qr-frame img { width: 100%; height: 100%; object-fit: contain; border-radius: 8px; }
.qr-caption { font-size: 13px; color: var(--text); font-weight: 600; margin: 0; }
.qr-note { font-size: 12.5px; color: var(--muted); margin: 0; }

.contact-side h3 { font-size: 16px; margin-bottom: 12px; }
.contact-side ul.dots li { font-size: 13.5px; }
.quick { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }

@media (max-width: 980px) {
  .hero { grid-template-columns: 1fr; }
  .call-items { grid-template-columns: 1fr; }
  .ethos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .contact-wrap { grid-template-columns: 1fr; }
}
@media (max-width: 680px) {
  .hero { padding: 22px; }
  .hero h1 { font-size: 28px; }
  .keypoints { grid-template-columns: 1fr; }
  .motto-main strong { font-size: 20px; }
  .ethos { grid-template-columns: 1fr; }
  .block { margin-top: 36px; }
}
</style>
