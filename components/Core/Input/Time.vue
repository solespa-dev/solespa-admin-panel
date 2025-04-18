<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <v-text-field
        v-bind="attr"
        :active="openDialog"
        :focused="openDialog"
        v-model="value"
        :placeholder="props.placeholder ?? label"
        :rules="_rules"
        readonly
      >
        <v-dialog
          v-model="openDialog"
          activator="parent"
          width="auto "
          :retain-focus="false"
        >
          <v-time-picker
            v-if="openDialog"
            v-model="value"
            format="24hr"
            :min="props.min"
            :max="props.max"
          />
        </v-dialog>
      </v-text-field>
    </template>
  </CHInputBaseContainer>
</template>
<script lang="ts" setup>
const props = defineProps(InputTimeProps);
const emit = defineEmits(['update:modelValue']);

const openDialog = ref(false);

const { value, label } = useInput(
  () => props.modelValue,
  v => emit('update:modelValue', v),
  { label: props.label, required: props.required }
);

const _rules = computed(() => {
  let defaultRules: any = ValidationRules[`vrText`];
  if (props.required) defaultRules = ValidationRules[`vrTextRequired`];
  return [...defaultRules, ...props.rules];
});
</script>
