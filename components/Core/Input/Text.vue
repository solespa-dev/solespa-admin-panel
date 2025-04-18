<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-if="$slots['prepend']" #prepend>
      <slot name="prepend" />
    </template>
    <template v-slot="attr">
      <v-text-field
        v-model="value"
        v-bind="attr"
        :placeholder="props.placeholder ?? label"
        :error="props.errorMassage"
        :error-messages="props.errorMassage"
        :rules="_rules"
        :type="props.number ? 'number' : 'text'"
      />
    </template>
  </CHInputBaseContainer>
</template>
<script lang="ts" setup>
const props = defineProps(InputTextProps);
const emit = defineEmits(['update:modelValue']);

const { value, label } = useInput(
  () => props.modelValue,
  v => emit('update:modelValue', v),
  { label: props.label, required: props.required }
);

const _rules = computed(() => {
  const type = props.email ? 'Email' : 'Text';
  let defaultRules: any = [...ValidationRules[`vr${type}`], ...props.rules];
  if (props.required) defaultRules = ValidationRules[`vr${type}Required`];
  if (props.number) defaultRules = ValidationRules[`vrNumber`];
  if (props.number && props.required)
    defaultRules = ValidationRules[`vrNumberRequired`];
  return [...defaultRules, ...props.rules];
});
</script>
