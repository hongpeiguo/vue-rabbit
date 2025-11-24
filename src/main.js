import {createApp} from 'vue'
import {createPinia} from 'pinia'
import {useIntersectionObserver} from "@vueuse/core";
import App from './App.vue'
import router from './router'

import '@/styles/common.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

app.directive('img-lazy', {
  mounted(el, biding) {
    //console.log(el,biding.value)
    useIntersectionObserver(
      el,
      ([{isIntersecting}]) => {
        console.log(isIntersecting)
        if (isIntersecting) {
          el.src = biding.value
        }
      }
    )
  }
})
