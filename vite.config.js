import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 项目站点部署在 /<repo>/ 子路径，因此 base 用相对路径，
// 本地 `vite dev` 与 Pages 上的静态托管都能直接跑。
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
