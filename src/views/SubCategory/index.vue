<script setup>
import {getCategoryFilterAPI} from '@/apis/category'
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import {getSubCategoryAPI} from "@/apis/category";
import GoodsItem from "@/views/Home/components/GoodsItem.vue";
// 获取面包屑导航数据
const filterData = ref({})
const route = useRoute()
const getFilterData = async () => {
  const res = await getCategoryFilterAPI(route.params.id)
  filterData.value = res.result
}
onMounted(() => getFilterData())
const goodList = ref([])
// 封装对象用来传参，针对post请求，页和页大小采用默认值传参
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime'
})
const getGoodList = async () => {
  const res = await getSubCategoryAPI(reqData.value)
  goodList.value = res.result.items
}
onMounted(() => getGoodList())

//tab切换回调函数
const tabChange = () => {
  console.log(reqData.value.sortField)
  // 再调一次重置sortField，但是要记得重置页数
  reqData.value.page = 1
  getGoodList()
}

// 无限滚动加载
// 1.配置v-infinite-scroll方法load和:infinite-scroll-disabled变量
// 2.load方法中page加一，再次获取数据，拼接老数据和新数据
// 3.判断items长度以修改disabled的值从而停止监听减少资源消耗
const disabled = ref(false)
const load = async () => {
  console.log('加载更多数据')
  // 获取下一页数据
  reqData.value.page++
  const res = await getSubCategoryAPI(reqData.value)
  // 使用了扩展运算符（...），将原有的 goodList 数组和新获取的 items 数组合并成一个全新的数组。
  goodList.value = [...goodList.value, ...res.result.items]
  // 加载完毕停止监听
  if (res.result.items.length === 0) {
    disabled.value = true
  }
}

</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${filterData.parentId}` }">
          {{ filterData.parentName }}
        </el-breadcrumb-item>
        <el-breadcrumb-item>{{ filterData.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <el-tabs v-model="reqData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <div class="body" v-infinite-scroll="load" :infinite-scroll-disabled="disabled">
        <!-- 商品列表-->
        <GoodsItem v-for="good in goodList" :goods="good" :key="good.id"/>
      </div>
    </div>
  </div>

</template>


<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>
