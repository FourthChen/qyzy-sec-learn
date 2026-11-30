<template>
  <div class="page">
    <div class="container about">
      <div class="section-head fade-up">
        <div class="eyebrow">About</div>
        <h2>关于这个备赛站</h2>
        <p>
          庆阳职业技术学院 数字信息系，面向甘肃省职业院校技能大赛「信息安全管理与评估」赛项的自建学习站。
          目标很实际：把规程里抽象的「综合实践能力」翻译成学生能照着练的清单。
        </p>
      </div>

      <div class="grid cols-2">
        <section class="card">
          <h3>赛项信息</h3>
          <dl class="kv">
            <div><dt>赛项名称</dt><dd>{{ compInfo.name }}（{{ compInfo.en }}）</dd></div>
            <div><dt>主办层级</dt><dd>{{ compInfo.host }}</dd></div>
            <div><dt>参赛组别</dt><dd>{{ compInfo.group }}</dd></div>
            <div><dt>总分</dt><dd>{{ compInfo.total }} 分</dd></div>
            <div><dt>时间安排</dt><dd>{{ compInfo.totalTime }}</dd></div>
            <div><dt>承训单位</dt><dd>{{ compInfo.school }}</dd></div>
          </dl>
        </section>

        <section class="card">
          <h3>模块与分值</h3>
          <ul class="clean mods">
            <li v-for="m in compInfo.modules" :key="m.no">
              <span class="no mono">模块{{ m.no }}</span>
              <div>
                <strong>{{ m.name }}</strong>
                <small>{{ m.time }} · 权重 {{ m.weight }}</small>
              </div>
              <b class="mono">{{ m.score }}</b>
            </li>
          </ul>
        </section>
      </div>

      <section class="card block">
        <h3>内容来源与使用说明</h3>
        <ul class="dots">
          <li>赛项结构、任务划分、分值权重依据全国职业院校技能大赛与甘肃省职业院校技能大赛公开的赛项规程、样题整理。</li>
          <li>具体设备品牌、软件版本、题目细节以当年赛场任务书为准；本站给出的是通用考点与练法，不替代官方规程。</li>
          <li>学习资源中，B 站条目使用官方搜索链接（关键词已按考点调好），文档、靶场、工具均为官方或社区公开站点。</li>
          <li>本站仅用于备赛学习与教学交流，所有渗透与攻防练习请在赛项提供的靶场或自建实验环境中进行。</li>
        </ul>
      </section>

      <section class="card block">
        <h3>技术说明</h3>
        <p class="muted">
          Vue 3 + Vite 构建，路由使用 hash 模式以便直接托管在 GitHub Pages；无后端、无数据库，
          内容全部以静态数据文件维护（<code>src/data/stages.js</code>、<code>resources.js</code>、<code>plan.js</code>、<code>quiz.js</code>），
          改内容不需要动组件。
        </p>
        <div class="links">
          <a class="btn" href="https://github.com/FourthChen/qyzy-sec-learn" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>
          <router-link class="btn ghost" to="/resources">资源库</router-link>
          <router-link class="btn ghost" to="/quiz">自测</router-link>
        </div>
      </section>

      <section class="card block contact">
        <h3>给学弟学妹的一句话</h3>
        <p>
          这个赛项没有玄学：阶段一靠不漏项，阶段二靠工具熟，阶段三靠题量。
          三件事都能用时间堆出来，唯一不能堆的是「以为自己会了」。所以每次练完，把答案写下来。
        </p>
      </section>
    </div>
  </div>
</template>

<script setup>
import { compInfo } from '../data/stages.js'
</script>

<style scoped>
.about { max-width: 1000px; }
h3 { font-size: 16px; margin-bottom: 14px; }
.block { margin-top: 18px; }
.kv { margin: 0; display: grid; gap: 10px; }
.kv div { display: grid; grid-template-columns: 84px 1fr; gap: 12px; font-size: 13.5px; }
.kv dt { color: var(--dim); }
.kv dd { margin: 0; color: var(--text); }

.mods { display: grid; gap: 10px; }
.mods li {
  display: grid;
  grid-template-columns: 62px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.04);
}
.mods .no { font-size: 11px; color: var(--cyan); }
.mods strong { font-size: 13.5px; display: block; }
.mods small { font-size: 11.5px; color: var(--dim); }
.mods b { font-size: 16px; color: var(--cyan); }

ul.dots li { font-size: 13.5px; }
p.muted { font-size: 13.5px; margin: 0; }
code {
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 1px 6px;
  font-size: 12px;
}
.links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
.contact { border-left: 3px solid var(--green); }
.contact p { margin: 0; font-size: 14px; color: var(--muted); }
</style>
