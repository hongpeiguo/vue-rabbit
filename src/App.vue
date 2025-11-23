<script setup></script>

<template>
  <el-button type="primary">主要按钮</el-button>
  <!-- 一级路由组件出口 -->
  <RouterView/>
  <div class="test">
    test scss
  </div>
</template>

<style scoped lang="scss">
.test{color: $priceColor}
</style>
