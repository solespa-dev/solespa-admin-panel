<template>
  <div
    class="_category-header text-body-2 font-weight-semibold"
    v-if="
      props.currentName[0]?.toLowerCase() !==
      props.previosName[0]?.toLowerCase()
    "
  >
    {{ props.currentName[0] }}
  </div>
</template>
<style lang="scss" scoped>
._category-header {
  width: 100%;
  background-color: $grey-color;
  padding: 4px 25px;
  text-transform: uppercase;
  position: sticky;
  top: 0;
}
</style>
<script setup lang="ts">
const props = defineProps({
  currentName: { default: '' },
  previosName: { default: '' },
});
</script>
