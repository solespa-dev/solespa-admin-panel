<template>
  <div class="_category-header" v-if="props.currentName !== props.previosName">
    {{ props.currentName }}
  </div>
</template>
<style lang="scss" scoped>
._category-header {
  width: 100%;
  background-color: $grey-color;
  padding: 4px 25px;
  @extend .title-3;
  text-transform: uppercase;
  position: sticky;
  top: 0;
}
</style>
<script setup lang="ts">
const props = defineProps({ currentName: { default: "" }, previosName: { default: "" } });
</script>
