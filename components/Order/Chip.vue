<template>
  <CoreChip :type="lib[status]" small>
    {{ status }}
  </CoreChip>
</template>

<script lang="ts" setup>
const props = defineProps({ status: { type: String, required: true } });

const lib: Record<string, string> = {
  Canceled: 'error',
  'Pending Collection': 'light-green',
  'In Progress': 'warning',
  Complete: 'success',
  Pending: 'pending',
  'Pending Ship': 'teal',
  Shipping: 'dangerous',
};
</script>

<style lang="scss" scoped></style>
