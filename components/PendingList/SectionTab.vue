<template>
  <div class="c-tab">
    <div :class="['tab', { 'tab-active': value == 0 }]" @click="value = 0">Touch Up</div>
    <div :class="['tab', { 'tab-active': value == 1 }]" @click="value = 1">QC</div>
    <div :class="['tab', { 'tab-active': value == 2 }]" @click="value = 2">On Hold</div>
  </div>
</template>
<style lang="scss" scoped>
.c-tab {
  display: flex;
  width: fit-content;
  border-top-left-radius: $primary-border-radius;
  border-top-right-radius: $primary-border-radius;
  background-color: $primary-light-color;
  .tab {
    @extend .title-3;
    color: $primary-color;
    flex: 1;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.3s;
    cursor: pointer;
    border-top-left-radius: $primary-border-radius;
    border-top-right-radius: $primary-border-radius;
    min-width:90px;
    @media screen and (min-width: $xs) {
      min-width: 100px;
    }
  }
  .tab-active {
    background-color: white;
  }
}
</style>
<script setup lang="ts">
const value = defineModel("modelValue");
</script>
