<template>
  <footer class="ft">
    <div class="container ft-inner">
      <div class="ft-main">
        <div>
          <strong>庆阳职业技术学院 · 数字信息系 职业技能大赛备赛站</strong>
          <p class="muted">
            面向甘肃省职业院校技能大赛「信息安全管理与评估」赛项的三阶段学习索引。
            内容依据公开的赛项规程与样题整理，仅供备赛学习使用。
          </p>
        </div>
        <div class="ft-links">
          <router-link to="/stage/s1">阶段一 · 网络与设备</router-link>
          <router-link to="/stage/s2">阶段二 · 应急与取证</router-link>
          <router-link to="/stage/s3">阶段三 · 渗透与理论</router-link>
          <router-link to="/resources">学习资源库</router-link>
          <router-link to="/plan">12 周备赛计划</router-link>
        </div>
      </div>
      <div class="ft-bottom">
        <span>© {{ year }} 庆阳职业技术学院 数字信息系 · 备赛学习资料</span>
        <span class="mono">Vue 3 + Vite · GitHub Pages</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.ft {
  border-top: 1px solid var(--line);
  background: rgba(6, 10, 18, 0.8);
  padding: 34px 0 22px;
  margin-top: 40px;
}
.ft-main { display: flex; justify-content: space-between; gap: 32px; flex-wrap: wrap; }
.ft-main strong { font-size: 14px; }
.ft-main p { margin: 8px 0 0; font-size: 13px; max-width: 520px; }
.ft-links { display: grid; gap: 6px; font-size: 13px; }
.ft-links a { color: var(--muted); text-decoration: none; }
.ft-links a:hover { color: var(--cyan); }
.ft-bottom {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  font-size: 12px;
  color: var(--dim);
}
</style>
