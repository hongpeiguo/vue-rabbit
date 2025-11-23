<script setup></script>

<template>
  <!-- 一级路由组件出口 -->
  <RouterView/>
  <div class="test">
    test scss
  </div>
</template>

<style scoped lang="scss">
.test{color: $priceColor}
</style>
