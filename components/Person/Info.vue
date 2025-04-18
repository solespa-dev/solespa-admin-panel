<template>
  <div>
    <label class="font-weight-semibold text-body-2"> {{ label }}: </label>
    <div class="text-body-1 mt-1"><slot></slot></div>
  </div>
</template>
<style lang="scss" scoped></style>
<script setup lang="ts">
const props = defineProps({ label: String });
</script>
