<template>
  <div class="c-body px-4">
    <div class="body" ref="bodyRef">
      <slot name="header"></slot>
      <div class="scroll-area">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-body {
  flex: 1;
  overflow: hidden;
  .body {
    height: 100%;
    border-radius: $primary-border-radius;
    background-color: white;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    .scroll-area {
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      scroll-behavior: smooth;
      position: relative;
      flex: 1;
    }
  }
}
</style>
<script lang="ts" setup>
const bodyRef = ref<Element | null>(null);
const route = useRoute();

onMounted(() => {
  if (route.hash && _isFunction(bodyRef.value?.scrollTo)) {
    bodyRef.value?.scrollTo(
      0,
      (document.getElementById(route.hash.replaceAll('#', ''))?.offsetTop ??
        0) - 120
    );
  }
});
</script>
