<template>
  <div class="c-page">
    <div :class="['c-page-body', { 'focus-left': $slots['side'] && !props.focusLeft }]">
      <v-slide-x-transition hide-on-leave>
        <slot name="body" />
      </v-slide-x-transition>
      <v-slide-y-reverse-transition hide-on-leave>
        <slot name="bottom"></slot>
      </v-slide-y-reverse-transition>
    </div>
    <v-scroll-x-reverse-transition hide-on-leave>
      <slot name="side" />
    </v-scroll-x-reverse-transition>
  </div>
</template>
<style lang="scss" scoped>
.c-page {
  display: flex;
  width: 100%;
  height: 100%;
  gap: 10px;
  padding: 0 12px 10px;

  @media screen and (min-width: $sm) {
    gap: 12px;
    padding: 0 14px 22px;
  }
  @media screen and (min-width: $md) {
    gap: 16px;
    padding: 0 20px 24px;
  }
  @media screen and (min-width: $lg) {
    gap: 20px;
    padding: 0 26px 28px;
  }
  @media screen and (min-width: $xl) {
    gap: 24px;
    padding: 0 30px 30px;
  }
  .c-page-body {
    height: 100%;
    max-height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: min(300px, 100%);
    @media screen and (min-width: $lg) {
      min-width: min(380px, 100%);
    }
  }
  .focus-left {
    width: 200px;
    @media screen and (min-width: $xs) {
      width: 250px;
    }
    @media screen and (min-width: $md) {
      width: 300px;
    }
    @media screen and (min-width: $lg) {
      width: 350px;
    }
    @media screen and (min-width: $xl) {
      width: 400px;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ focusLeft: Boolean });
</script>
