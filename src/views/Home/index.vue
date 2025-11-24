<script setup>
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeNew from './components/HomeNew.vue'
import HomeHot from './components/HomeHot.vue'
import homeProduct from './components/HomeProduct.vue'
import HomePanel from "@/views/Home/components/HomePanel.vue";
</script>

<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <homeProduct />
  <!-- 面板组件测试 -->
<!--  <homePanel title="新鲜好物" subTitle="新鲜出路 品质靠谱">-->
<!--<div>-->
<!--  水水水水水水水水-->
<!--</div>-->
<!--  </homePanel>-->
<!--  <homePanel title="人气推荐" subTitle="人气推荐，好多商品">-->
<!--    <div>-->
<!--      哈哈哈哈哈哈哈-->
<!--    </div>-->
<!--  </homePanel>-->
</template>

<style scoped>

</style>
