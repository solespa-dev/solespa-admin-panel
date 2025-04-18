<template>
  <div class="c-tab">
    <div v-for="(tab, i) in props.tabs" :class="['tab', { 'tab-active': value == i }]" @click="value = i">
      {{ tab }}
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-tab {
  display: flex;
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
  }
  .tab-active {
    background-color: white;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ tabs: Array });
const value = defineModel("modelValue");
</script>
