<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <v-menu :close-on-content-click="false" location="center">
        <template v-slot:activator="{ props: activator }">
          <v-text-field
            v-bind="{ ...attr, ...activator }"
            :active="openDialog"
            :focused="openDialog"
            v-model="dateProcess"
            :placeholder="props.placeholder ?? label"
            :rules="_rules"
            :clearable="props.clearable"
            readonly
          />
        </template>
        <v-date-picker
          v-model="value"
          :min="props.min"
          :max="props.max"
          :allowedDates="props.allowedDates"
        />
      </v-menu>
    </template>
  </CHInputBaseContainer>
</template>
<style lang="scss">
.v-overlay__content {
}
</style>
<script lang="ts" setup>
const props = defineProps(InputTimeProps);
const emit = defineEmits(['update:modelValue']);

const openDialog = ref(false);
const dayjs = useDayjs();

const { value, label } = useInput(
  () =>
    props.modelValue ? new Date(props.modelValue as unknown as string) : null,
  v => emit('update:modelValue', v),
  { label: props.label, required: props.required }
);

const dateProcess = computed({
  get: () => (value.value ? dayjs(value.value).format('DD-MM-YYYY') : ''),
  set: x => (value.value = x),
});

const _rules = computed(() => {
  let defaultRules: any = ValidationRules[`vrText`];
  if (props.required) defaultRules = ValidationRules[`vrTextRequired`];
  return [...defaultRules, ...props.rules];
});
</script>
