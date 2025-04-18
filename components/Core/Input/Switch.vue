<template>
  <v-switch v-bind="props" :label="label" v-model="value" :rules="_rules" inset density="compact" />
</template>
<script lang="ts" setup>
const props = defineProps(InputProps);
const emit = defineEmits(["update:modelValue"]);

const { value, label } = useInput(
  () => props.modelValue,
  (v) => emit("update:modelValue", v),
  { label: props.label, required: props.required }
);

const _rules = computed(() => {
  let defaultRules: any = ValidationRules.vrSwitch;
  if (props.required) defaultRules = ValidationRules.vrSwitchRequired;
  return [...defaultRules, ...props.rules];
});
</script>
