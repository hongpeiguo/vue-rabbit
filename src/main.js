import {createApp} from 'vue'
import {createPinia} from 'pinia'
import App from './App.vue'
import router from './router'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import {lazyPlugin} from '@/directives/index.js'
import {componentPlugin} from "@/components/index.js";
import '@/styles/common.scss'

const app = createApp(App)

// 1. 创建Pinia实例并配置插件
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 2. 按合理顺序挂载插件/实例（建议先挂载Pinia，再挂载路由等）
app.use(pinia) // 仅挂载一次配置好的Pinia实例
app.use(router)
app.use(lazyPlugin)
app.use(componentPlugin)

app.mount('#app')
