<template>
  <div :class="`d-flex justify-${props.justify} gap-12 align-center`">
    <label class="text-caption text-lg-body-2">{{ props.label }}:</label>
    <div
      class="text-caption text-lg-body-2 font-weight-semibold"
      :style="{
        'line-height': props.withoutLineHeight ? '100%' : 'unset',
        textAlign: 'right',
      }"
    >
      <slot></slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps({
  label: String,
  justify: { type: String, default: 'space-between' },
  withoutLineHeight: Boolean,
});
</script>
