import {createRouter, createWebHistory} from 'vue-router'
import Login from '@/views/Login/index.vue'
import Home from '@/views/Home/index.vue'
import Layout from '@/views/Layout/index.vue'
import Category from '@/views/Category/index.vue'
import SubCategory from '@/views/SubCategory/index.vue'
import Detail from '@/views/Detail/index.vue'
const router = createRouter({
  // 启用 HTML5 History 模式路由（URL 美观无 #）
  // 基于环境变量动态设置应用基础路径
  // 适用于开发和生产环境的路由配置

  /**
   * apis 包：主要用于封装接口请求逻辑，是前端与后端交互的 “数据通信层”。
   * 它集中管理所有与后端 API 的交互（如基于 Axios 封装 GET/POST 请求），
   * 分类维护不同业务模块的接口（如用户模块、商品模块的接口函数），目的是统一接口调用规范、减少重复代码，方便接口维护和复用。
   *
   * router 包：基于vue-router库实现路由管理，是前端页面导航的 “路径控制层”。
   * 负责映射 URL 路径与 Vue 组件，管理页面跳转、路由参数传递、路由守卫（如登录拦截）、
   * 嵌套路由等，核心是实现单页应用（SPA）的页面切换与导航控制。
   *
   * 路由：决定 “什么时候显示哪个页面”（导航控制）；
   * api：决定 “页面显示后加载什么数据”（数据通信）。
   */
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        },
        {
          path: 'category/sub/:id',
          component: SubCategory
        },
        {
          path: 'detail/:id',
          component: Detail
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    }
  ],
  scrollBehavior() {
    return {
      top: 0
    }
  }
})

export default router
