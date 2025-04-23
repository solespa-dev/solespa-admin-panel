<template>
  <CoreChip :type="orderConvertor(status).type" small>
    {{ orderConvertor(status).value }}
  </CoreChip>
</template>

<script lang="ts" setup>
const props = defineProps({ status: { type: String, required: true } });

const { orderConvertor } = useStatus();
</script>

<style lang="scss" scoped></style>
