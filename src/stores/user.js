// 管理用户数据

import {defineStore} from "pinia";
import {ref} from "vue";
import {loginAPI} from "@/apis/user.js";

export const useUserStore = defineStore('user', () => {
  // 准备空对象接收数据,state
  const userInfo = ref({})
  // 写方法获取数据并装入对象,action
  const getUserInfo = async ({account, password}) => {
    const res = await loginAPI({account, password})
    userInfo.value = res.result
  }
  // 一起返回
  return {userInfo, getUserInfo}
})
