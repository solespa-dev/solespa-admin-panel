<template>
  <div class="c-page-header">
    <slot></slot>
    <slot name="append"></slot>
  </div>
</template>
<style lang="scss" scoped>
.c-page-header {
  @extend .title-2;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0 8px;
  @media screen and (min-width: $xs) {
    padding: 12px 0 10px;
  }
  @media screen and (min-width: $md) {
    padding: 14px 0 12px;
  }
  @media screen and (min-width: $lg) {
    padding: 16px 0 14px;
  }
  @media screen and (min-width: $xl) {
    padding: 18px 0 16px;
  }
}
</style>
