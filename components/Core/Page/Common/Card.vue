<template>
  <CorePageBaseCard class="d-flex flex-column" :overflow="props.overflow">
    <CHContainer>
      <CorePageBaseHeader
        v-if="props.title"
        class="d-flex justify-space-between align-center w-100"
      >
        <div class="d-flex gap-8 align-center">
          <slot name="header-prepend" />
          <div>{{ props.title }}</div>
        </div>
        <slot name="header-append" />
      </CorePageBaseHeader>
    </CHContainer>
    <slot />
  </CorePageBaseCard>
</template>
<style lang="scss" scoped></style>
<script setup>
const props = defineProps({ title: String, overflow: Boolean });
</script>
