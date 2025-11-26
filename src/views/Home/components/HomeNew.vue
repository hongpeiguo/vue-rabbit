<script setup>
import HomePanel from "@/views/Home/components/HomePanel.vue";
import {findNewAPI} from "@/apis/home.js";
import {onMounted, ref} from "vue";

const newList = ref([])
// async 关键字用于声明一个函数是异步的，它的返回值会自动被包装成一个 Promise 对象。
// 暂停异步函数执行：await 用于等待一个 Promise 完成（resolved），并返回其结果。
// 必须在 async 函数内使用：await 不能在普通函数中使用，只能在 async 函数内部。
// async 等于自动调用Promise.resolve().then(() => {xxx});
const getNewList = async () => {
  const res = await findNewAPI()
  newList.value = res.result
}
onMounted(() => getNewList())
</script>

<template>
  <HomePanel title="新鲜好物" subTitle="新鲜出炉 品质靠谱">
    <ul class="goods-list">
      <li v-for="item in newList" :key="item.id">
<!--        用``要:,,,,to配合静态路由，:to配合模板字符串-->
        <RouterLink :to="`/detail/${item.id}`">
          <img :src="item.picture" alt="图片网址" />
          <p class="name">{{ item.name }}</p>
          <p class="price">&yen;{{ item.price }}</p>
        </RouterLink>
      </li>
    </ul>
  </HomePanel>
  <!-- 下面是插槽主体内容模版
  <ul class="goods-list">
    <li v-for="item in newList" :key="item.id">
      <RouterLink to="/">
        <img :src="item.picture" alt="" />
        <p class="name">{{ item.name }}</p>
        <p class="price">&yen;{{ item.price }}</p>
      </RouterLink>
    </li>
  </ul>
  -->
</template>


<style scoped lang='scss'>
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 406px;

  li {
    width: 306px;
    height: 406px;

    background: #f0f9f4;
    transition: all .5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 306px;
      height: 306px;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }

    .price {
      color: $priceColor;
    }
  }
}
</style>
