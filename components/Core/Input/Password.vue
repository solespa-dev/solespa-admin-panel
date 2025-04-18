<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-if="$slots['prepend']" #prepend>
      <slot name="prepend" />
    </template>
    <template v-slot="attr">
      <v-text-field
        v-model.trim="value"
        v-bind="attr"
        :placeholder="props.placeholder ?? label"
        :rules="_rules"
        :type="hiddenMode ? 'password' : 'text'"
        :append-inner-icon="hiddenMode ? 'mdi-eye-closed' : 'mdi-eye-outline'"
        @click:append-inner="handleToggleVisible"
      />
    </template>
  </CHInputBaseContainer>
</template>
<script lang="ts" setup>
const props = defineProps(InputTextProps);
const emit = defineEmits(['update:modelValue']);

const hiddenMode = ref(true);

const { value, label } = useInput(
  () => props.modelValue,
  v => emit('update:modelValue', v),
  { label: props.label, required: props.required }
);

const _rules = computed(() => {
  // const type = props.email ? "Email" : "Text";
  let defaultRules: any = ValidationRules[`vrText`];
  if (props.required) defaultRules = ValidationRules[`vrTextRequired`];
  // if (props.number) defaultRules = ValidationRules[`vrNumber`];
  // if (props.number && props.required) defaultRules = ValidationRules[`vrNumberRequired`];
  // return [...defaultRules, ...props.rules];
  return [...defaultRules, ...props.rules];
});

const handleToggleVisible = () => (hiddenMode.value = !hiddenMode.value);
</script>
