// 管理用户数据

import {defineStore} from "pinia";
import {ref} from "vue";
import {loginAPI} from "@/apis/user.js";

// pinia的存储是基于内存的，刷新就丢失，为了保持登录状态要配合持久化进行存储，即token
export const useUserStore = defineStore('user', () => {
  // 准备空对象接收数据,state
  const userInfo = ref({})

  // 写方法获取数据并装入对象,action
  const getUserInfo = async ({account, password}) => {
    const res = await loginAPI({account, password})
    userInfo.value = res.result
  }

  // 退出时清除用户信息,action
  const clearUserInfo = () => {
    userInfo.value = {}
  }

  // 一起返回
  return {userInfo, getUserInfo, clearUserInfo}
}, {
  // 开启持久化
  persist: true
})
