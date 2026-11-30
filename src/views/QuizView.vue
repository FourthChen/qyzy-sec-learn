<template>
  <div class="page">
    <div class="container">
      <div class="section-head fade-up">
        <div class="eyebrow">Self Check</div>
        <h2>填空自测 · {{ quizBank.length }} 题</h2>
        <p>
          覆盖三个阶段、法规与取证常识。点选项立刻判分并给解析，答完一轮看正确率——
          低于 80% 就回去补对应赛段的知识点，比盲目刷视频有效。
        </p>
      </div>

      <!-- 计分板 -->
      <div class="board card">
        <div class="b-item">
          <b class="mono">{{ answeredCount }}<i>/{{ quizBank.length }}</i></b>
          <span>已作答</span>
        </div>
        <div class="b-item">
          <b class="mono ok">{{ correctCount }}</b>
          <span>答对</span>
        </div>
        <div class="b-item">
          <b class="mono bad">{{ answeredCount - correctCount }}</b>
          <span>答错</span>
        </div>
        <div class="b-item">
          <b class="mono">{{ rate }}%</b>
          <span>正确率</span>
        </div>
        <button class="btn ghost reset" @click="reset">重新开始</button>
      </div>

      <div class="bar">
        <div class="bar-fill" :style="{ width: answeredCount / quizBank.length * 100 + '%' }"></div>
      </div>

      <!-- 题目 -->
      <div class="qs">
        <article
          v-for="(item, i) in quizBank"
          :key="i"
          class="q card"
          :class="stateClass(i)"
        >
          <div class="q-head">
            <span class="q-no mono">Q{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ item.q }}</h3>
            <span class="q-stage tag">{{ stageLabel(item.stage) }}</span>
          </div>

          <div class="opts">
            <button
              v-for="(opt, j) in item.options"
              :key="j"
              class="opt"
              :class="optClass(i, j)"
              :disabled="isAnswered(i)"
              @click="choose(i, j)"
            >
              <span class="letter mono">{{ 'ABCD'[j] }}</span>
              <span class="txt">{{ opt }}</span>
              <span v-if="isAnswered(i) && j === item.answer" class="mark ok">✓</span>
              <span v-else-if="isAnswered(i) && picked[i] === j" class="mark bad">✕</span>
            </button>
          </div>

          <div v-if="isAnswered(i)" class="explain">
            <span class="lab mono">解析</span>
            <p>{{ item.explain }}</p>
          </div>
        </article>
      </div>

      <div v-if="allDone" class="done card">
        <h3>{{ rate >= 80 ? '这一轮稳了' : '还差一口气' }}</h3>
        <p>
          正确率 {{ rate }}%（{{ correctCount }} / {{ quizBank.length }}）。
          {{ rate >= 80 ? '接下来去资源库找对应赛段的实操视频，把会的变成做得出的。' : '先回到错题所属赛段的详情页，把对应知识点和练法过一遍再回来重做。' }}
        </p>
        <div class="done-actions">
          <button class="btn" @click="reset">再来一轮</button>
          <router-link to="/resources" class="btn primary">去资源库</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { quizBank } from '../data/quiz.js'

const picked = reactive({})

const isAnswered = (i) => picked[i] !== undefined
const answeredCount = computed(() => Object.keys(picked).length)
const correctCount = computed(() =>
  Object.keys(picked).filter((k) => picked[k] === quizBank[k].answer).length
)
const rate = computed(() =>
  answeredCount.value ? Math.round((correctCount.value / answeredCount.value) * 100) : 0
)
const allDone = computed(() => answeredCount.value === quizBank.length)

function choose(i, j) {
  if (isAnswered(i)) return
  picked[i] = j
}

function reset() {
  Object.keys(picked).forEach((k) => delete picked[k])
}

const optClass = (i, j) => {
  if (!isAnswered(i)) return ''
  if (j === quizBank[i].answer) return 'right'
  if (picked[i] === j) return 'wrong'
  return 'fade'
}

const stateClass = (i) => {
  if (!isAnswered(i)) return ''
  return picked[i] === quizBank[i].answer ? 'is-right' : 'is-wrong'
}

const STAGE = { s1: '阶段一', s2: '阶段二', s3: '阶段三', theo: '法规/理论' }
const stageLabel = (s) => STAGE[s] || '综合'
</script>

<style scoped>
.board {
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
  padding: 18px 22px;
  margin-top: 20px;
}
.b-item { display: flex; flex-direction: column; }
.b-item b { font-size: 24px; line-height: 1.1; }
.b-item b i { font-size: 13px; color: var(--dim); font-style: normal; }
.b-item b.ok { color: var(--green); }
.b-item b.bad { color: var(--rose); }
.b-item span { font-size: 11.5px; color: var(--dim); letter-spacing: 0.06em; }
.reset { margin-left: auto; }

.bar { height: 3px; border-radius: 99px; background: rgba(90, 130, 190, 0.16); margin: 14px 0 26px; overflow: hidden; }
.bar-fill { height: 100%; background: linear-gradient(90deg, #38bdf8, #a78bfa); transition: width 0.3s ease; }

.qs { display: grid; gap: 14px; }
.q { padding: 20px; }
.q.is-right { border-color: rgba(52, 211, 153, 0.4); }
.q.is-wrong { border-color: rgba(251, 113, 133, 0.4); }
.q-head { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }
.q-no { font-size: 12px; color: var(--cyan); }
.q-head h3 { font-size: 15.5px; flex: 1; min-width: 200px; }
.q-stage { font-size: 11px; }

.opts { display: grid; gap: 8px; }
.opt {
  display: flex;
  align-items: center;
  gap: 11px;
  text-align: left;
  padding: 10px 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.03);
  color: var(--text);
  font-family: var(--font);
  font-size: 13.5px;
  cursor: pointer;
  transition: all 0.16s ease;
}
.opt:hover:not(:disabled) { border-color: var(--line-strong); background: rgba(56, 189, 248, 0.09); }
.opt:disabled { cursor: default; }
.letter {
  width: 22px; height: 22px; flex-shrink: 0;
  display: grid; place-items: center;
  border-radius: 6px;
  font-size: 11.5px;
  border: 1px solid var(--line-strong);
  color: var(--muted);
}
.txt { flex: 1; }
.opt.right { border-color: rgba(52, 211, 153, 0.55); background: rgba(52, 211, 153, 0.1); }
.opt.right .letter { color: var(--green); border-color: var(--green); }
.opt.wrong { border-color: rgba(251, 113, 133, 0.55); background: rgba(251, 113, 133, 0.1); }
.opt.wrong .letter { color: var(--rose); border-color: var(--rose); }
.opt.fade { opacity: 0.48; }
.mark { font-size: 14px; font-weight: 700; }
.mark.ok { color: var(--green); }
.mark.bad { color: var(--rose); }

.explain {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(56, 189, 248, 0.06);
  border: 1px dashed var(--line-strong);
  display: flex;
  gap: 10px;
}
.explain .lab { font-size: 11px; color: var(--cyan); flex-shrink: 0; padding-top: 2px; }
.explain p { margin: 0; font-size: 13px; color: var(--muted); }

.done { margin-top: 26px; text-align: center; padding: 30px; }
.done h3 { font-size: 20px; }
.done p { color: var(--muted); font-size: 14px; max-width: 640px; margin: 10px auto 18px; }
.done-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

@media (max-width: 680px) {
  .board { gap: 16px; }
  .reset { margin-left: 0; width: 100%; }
}
</style>
