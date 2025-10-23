<template>
  <div
    class="flex-1 d-flex flex-column bg-disabled rounded-lg px-3 py-2"
    style="height: fit-content"
  >
    <div class="d-flex align-center gap-5">
      <Icon
        v-if="!isOver"
        name="material-symbols:check-circle-rounded"
        class="text-success"
      ></Icon>
      <div
        class="text-caption white-nowrap"
        :style="{ opacity: isOver ? '0.5' : '1' }"
      >
        {{ label }}
      </div>
    </div>
    <div v-if="isOver">
      <slot name="current-prepand"></slot>
      <span :class="{ 'font-weight-semibold text-error': isOver }">
        {{ current }}
      </span>
      {{ lessThan ? '<' : '/' }} {{ target }}
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  label: String,
  isOver: Boolean,
  target: Number,
  current: Number,
  lessThan: Boolean,
});
</script>

<style lang="scss" scoped></style>
