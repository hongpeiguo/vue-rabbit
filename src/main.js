import {createApp} from 'vue'
import {createPinia} from 'pinia'
import App from './App.vue'
import router from './router'
// 全局指令注册
import {lazyPlugin} from '@/directives/index.js'
import {componentPlugin} from "@/components/index.js";
import '@/styles/common.scss'

const app = createApp(App)

app.use(lazyPlugin)
app.use(createPinia())
app.use(router)
app.use(componentPlugin)
app.mount('#app')


