// 封装分类数据业务代码
import {onMounted, ref} from "vue";
import {onBeforeRouteUpdate, useRoute} from "vue-router";
import {getTopCategoryAPI} from "@/apis/category.js";

export function useCategory(){
  const categoryData = ref({})
  const route = useRoute()
// 默认参数id
  const getCategory = async (id = route.params.id) => {
    const res = await getTopCategoryAPI(id)
    console.log('API 返回数据：', res)
    categoryData.value = res.result
  }
  onMounted(() => getCategory())

  onBeforeRouteUpdate((to) => {
    console.log("路由变化了")
    console.log(to)
    getCategory(to.params.id)
  })
  return {
    categoryData
  }
}
