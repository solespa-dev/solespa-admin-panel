<template>
  <CoreChip :type="lib[status]" small>
    {{ status }}
  </CoreChip>
</template>

<script lang="ts" setup>
const props = defineProps({ status: { type: String, required: true } });

const lib: Record<string, string> = {
  Complete: 'success',
  'Touch Up': 'info',
  'In Progress': 'warning',
  Pending: 'pending',
};
</script>

<style lang="scss" scoped></style>
