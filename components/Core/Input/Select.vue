<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <v-select
        v-bind="attr"
        :placeholder="props.placeholder ?? label"
        :multiple="props.multiple"
        :clearable="props.clearable"
        v-model="value"
        :items="props.options ?? items"
        :rules="_rules"
        no-data-text="-"
        rounded
        item-value="id"
        item-title="name"
        :return-object="props.returnObject"
      >
        <template #prepend-item v-if="props.multiple && !_isEmpty(items)">
          <CHInputBaseOptionSelectAll
            :toggleSelectAll="toggleSelectAll"
            :partiallySelected="selected.partially.value"
            :fullySelected="selected.fully.value"
          />
        </template>
        <template #selection="{ item, index }" v-if="props.multiple">
          <CHInputBaseOptionSelection
            v-bind="{ index, item, value }"
            :fullySelected="selected.fully.value"
          />
        </template>
      </v-select>
    </template>
  </CHInputBaseContainer>
</template>
<style lang="scss">
.v-select__content {
  border-radius: $secondary-border-radius !important;
  box-shadow: $primary-box-shadow !important;
}
</style>
<script lang="ts" setup>
const props = defineProps(InputOptionProps);
const emit = defineEmits(['update:modelValue', 'change']);

const { value, label, items, selected, toggleSelectAll } = useInputOption(
  () => props.modelValue,
  v => {
    emit('update:modelValue', v);
    emit('change', v);
  },
  props.options ??
    (_isFunction(props.useOptions) ? await props.useOptions() : []),
  { label: props.label, required: props.required, multiple: props.multiple }
);

const _rules = computed(() => {
  const type = props.multiple ? 'MultipleSelect' : 'Select';
  let defaultRules: any = ValidationRules[`vr${type}`];
  if (props.required) defaultRules = ValidationRules[`vr${type}Required`];
  return [...defaultRules, ...props.rules];
});
</script>
