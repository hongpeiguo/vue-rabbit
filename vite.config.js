import {fileURLToPath, URL} from 'node:url'

import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import {ElementPlusResolver} from 'unplugin-vue-components/resolvers'
// https://vite.dev/config/

/**
 * 是 Vite 构建工具的配置文件，用来自定义项目的构建、开发服务器、插件等所有行为。可以理解为 Vite 的 “控制面板”，几乎所有关于项目的配置都在这里进行。
 * 核心作用
 * 项目配置：定义项目根目录、构建输出目录、静态资源处理等。
 * 开发服务器：配置本地开发时的端口、代理、热更新等。
 * 构建优化：设置 ESBuild、Rollup 的选项，优化打包体积和速度。
 * 插件扩展：引入和配置 Vite 插件（如 Vue、React、TS 支持，或自定义插件）。
 * 环境变量：定义不同环境（开发 / 生产）的全局变量。
 */

/**
 * @use "@/styles/element/index.scss" as *;作用：
 * 覆盖EPui的配置
 * 导入 Element Plus 所有组件的默认样式（如按钮、输入框、弹窗等的基础样式）；
 * 允许在该文件后覆盖 Element Plus 的默认变量（如主题色、组件尺寸、边框圆角等），实现主题定制。
 * as * 的含义：将该文件中所有导出的内容（变量、混合器、样式规则）「全局暴露」，无需前缀即可直接使用（比如 Element Plus
 * 的默认变量 $--color-primary 可直接引用）。
 */

/**
 * @use "@/styles/var.scss" as *;作用：
 * 方便直接使用颜色等属性
 * 定义项目全局通用的变量（如主色 $primary-color、辅助色 $secondary-color、字体大小 $font-size-base、边框半径 $border-radius 等）；
 * 定义可复用的混合器（如 @mixin flex-center 用于快速实现 flex 居中）；
 * 统一项目样式风格，方便后续维护（修改一处变量，全局生效）。
 * as * 的含义：同样将文件中所有变量、混合器全局暴露，在任何组件样式中都能直接使用（无需写前缀）。
 */
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver({importStyle: "sass"})],
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))  //实际转化路径
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/styles/element/index.scss" as *;
          @use "@/styles/var.scss" as *;
          `,
      }
    }
  }
})
