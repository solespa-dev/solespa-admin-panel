<template>
  <div class="page-card" :style="{ overflow: props.overflow ? 'unset' : 'hidden' }">
    <slot></slot>
  </div>
</template>
<style lang="scss" scoped>
.page-card {
  background-color: white;
  border-radius: 20px;
  @media screen and (min-width: $lg) {
    border-radius: 24px;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ overflow: Boolean });
</script>
