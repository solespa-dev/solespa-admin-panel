<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <v-autocomplete
        v-bind="attr"
        :placeholder="props.placeholder ?? label"
        :multiple="props.multiple"
        :clearable="props.clearable"
        v-model="value"
        @update:search="handleSearch"
        :items="props.options ?? items"
        :rules="_rules"
        no-data-text="-"
        rounded
        item-value="id"
        :item-title="itemTitle"
        return-object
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
      </v-autocomplete>
    </template>
  </CHInputBaseContainer>
</template>
<style lang="scss">
.v-autocomplete__content {
  border-radius: $secondary-border-radius !important;
  box-shadow: $primary-box-shadow !important;
}
</style>
<script lang="ts" setup>
const props = defineProps({
  ...InputOptionProps,
  path: String,
  itemTitle: { default: 'name' },
  addonItems: { type: Array, default: [] },
});
const emit = defineEmits(['update:modelValue', 'change']);

const search = ref('~');

const handleSearch = _debounce(x => (search.value = x ?? '~'), 150);

const { data } = useGetFetch(
  () =>
    `/${props.path}/search/${_trim(search.value) == '' ? '~' : search.value}`
);

const items = computed(
  () => [...(data.value ?? []), ...props.addonItems] ?? []
);

const { value, label, selected, toggleSelectAll } = useInputOption(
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
