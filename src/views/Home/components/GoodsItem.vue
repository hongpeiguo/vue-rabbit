<script setup>
/**
 * setup实现默认隐式导出，原型如下
 * export default defineComponent({
 *   setup() {
 *     // 这里是你在 <script setup> 中写的代码
 *     // defineProps 会被处理成组件的 props
 *     // ...
 *   },
 *   template: `...`, // 你的模板内容
 *   // ...
 * });
 */
defineProps({
  goods: {
    type: Object,
    default: () => {
    }
  }
})
</script>

<template>
  <RouterLink to="/" class="goods-item">
    <img v-img-lazy="goods.picture" alt=""/>
    <p class="name ellipsis">{{ goods.name }}</p>
    <p class="desc ellipsis">{{ goods.desc }}</p>
    <p class="price">&yen;{{ goods.price }}</p>
  </RouterLink>
</template>

<style scoped lang="scss">
.goods-item {
  display: block;
  width: 220px;
  padding: 20px 30px;
  text-align: center;
  transition: all .5s;

  &:hover {
    transform: translate3d(0, -3px, 0);
    box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
  }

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
</style>
