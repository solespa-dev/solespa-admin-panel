<template>
  <div
    :class="[
      '_chip font-weight-semibold text-body-2',
      `${props.type}-chip`,
      { small: props.small },
    ]"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  type: {
    type: String as PropType<
      | 'info'
      | 'success'
      | 'error'
      | 'warning'
      | 'pending'
      | 'dangerous'
      | string
    >,
    default: 'info',
  },
  small: Boolean,
});
</script>

<style lang="scss" scoped>
._chip {
  font-weight: bold;
  background-color: $primary-light-color;
  color: $primary-color;
  border-radius: 150px;
  display: flex;
  align-items: center;
  height: fit-content;
  white-space: nowrap;
  padding: 3px 16px;
  @media screen and (min-width: $lg) {
    padding: 4px 20px;
  }
}

.info-chip {
  color: $info-color;
}

.error-chip {
  background-color: $error-color;
  color: $error-dark-color;
}
.success-chip {
  background-color: $success-color;
  color: $success-dark-color;
}

.warning-chip {
  background-color: $warning-color;
  color: $warning-dark-color;
}

.pending-chip {
  background-color: $grey-color;
  color: black;
}

.dangerous-chip {
  background-color: #ffe0b2;
  color: #ef6c00;
}

.light-green-chip {
  background-color: #dcedc8;
  color: #558b2f;
}

.teal-chip {
  background-color: #e0f2f1;
  color: #009688;
}

.empty-chip {
  background-color: unset;
  color: unset;
}
.small {
  padding: 2px 12px;
}
</style>
