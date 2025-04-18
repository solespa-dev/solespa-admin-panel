<template>
  <div :class="['_c-input', { '_input-active': showLabel }]">
    <label v-if="showLabel" class="label">{{ props.label }}</label>
    <slot
      class="_input"
      v-bind="{
        ..._omit(props, ['label', 'value']),
        bgColor: props.bgColor ?? 'grey',
        density: 'compact',
        rounded: 'pill',
        variant: 'solo',
      }"
    />
  </div>
</template>
<style lang="scss">
._c-input {
  padding-top: 0;
  position: relative;
  transition: padding 0.3s;
  width: 100%;
  .label {
    @extend .body-2;
    margin-left: 8px;
    transform: translateY(80%);
    position: absolute;
    transition: transform 0.3s;
    top: 0;
  }
  ._input {
    .v-input__control {
      z-index: 10;

      .v-field {
        box-shadow: none !important;
        z-index: 0;
        .v-field__input {
        }
      }
    }
  }
}
._input-active {
  padding-top: 20px;
  .label {
    transform: translateY(0);
  }
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}
</style>
<script setup lang="ts">
const props = defineProps({ ...InputProps, label: String, value: {} });
const showLabel = computed(
  () => isNotEmpty(props.value) && isNotEmpty(props.label?.replaceAll("*", "").trim())
);
const isNotEmpty = (v: any) => v !== null && v !== undefined && v !== "";
</script>
