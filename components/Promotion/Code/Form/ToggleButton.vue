<template>
  <div :class="['c-toggle', { 'to-right': !_value }]">
    <div class="toggle-button" @click="_value = true">
      <v-icon size="20">mdi-percent-outline</v-icon>
    </div>
    <div class="toggle-button" @click="_value = false">
      <v-icon size="20">mdi-currency-usd</v-icon>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.c-toggle {
  display: flex;
  height: 56px;
  width: 100%;
  background-color: $grey-color;
  border-radius: 16px;
  position: relative;
  z-index: 0;
  margin-bottom: 22px;
  &:after {
    content: '';
    background-color: $primary-color;
    border-radius: 16px;
    width: 50%;
    height: 100%;
    position: absolute;
    left: 0;
    z-index: -1;
    transition: left 0.3s;
  }
  .toggle-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    transition: color 0.3s;
    cursor: pointer;
    &:first-child {
      color: white;
    }
  }
}
.to-right {
  &:after {
    left: 50%;
  }
  .toggle-button {
    &:first-child {
      color: black;
    }
    &:last-child {
      color: white;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(['update:modelValue']);

const _value = computed({
  get: () => props.modelValue,
  set: v => emit('update:modelValue', v),
});
</script>
