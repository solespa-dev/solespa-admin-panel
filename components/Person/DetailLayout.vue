<template>
  <CHCard class="c-person-detail-layout">
    <div class="c-top">
      <slot name="top" />
    </div>
    <div class="c-body">
      <slot />
    </div>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-person-detail-layout {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  .c-top {
    border-bottom: 1px solid $grey-color;
    padding-bottom: 20px;
  }
  .c-body {
    margin-top: 4px;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
}
</style>
<script setup></script>
