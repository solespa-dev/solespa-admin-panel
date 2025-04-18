<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <div class="c-dropzone">
        <CHInputBaseDropzoneContainer :id="id" v-model="value">
          <template v-slot="{ src, extension }">
            <CoreDisplayResource
              v-if="src !== ''"
              :src="src"
              :extension="extension"
            />
            <div v-else class="placeholder">
              <div>Drag files here to upload</div>
              <v-icon>mdi-cloud-upload</v-icon>
            </div>
          </template>
        </CHInputBaseDropzoneContainer>
        <v-file-input
          v-bind="attr"
          :id="id"
          v-model="value"
          :rules="_rules"
          :accept="accept"
        />
      </div>
    </template>
  </CHInputBaseContainer>
</template>
<style lang="scss" scoped>
.c-dropzone {
  display: flex;
  flex-direction: column;
  gap: 10px;
  label {
    min-height: 300px;
    width: 100%;
    border: $primary-border-color 2px dashed;
    border-radius: $primary-border-radius;
    cursor: pointer;
    transition: 0.3s all;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover {
      background-color: rgba($color: #000000, $alpha: 0.05);
    }
    .placeholder {
      color: $grey-color;
      display: flex;
      flex-direction: column;
      gap: 5px;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  ...InputProps,
  modelValue: [File],
  accept: String,
});
const emit = defineEmits(['update:modelValue']);

const id = useId();

const { value, label } = useInput(
  () => (props.modelValue ? [props.modelValue] : []),
  v => emit('update:modelValue', _isEmpty(v) ? null : v[0]),
  { label: props.label, required: props.required }
);

const _rules = computed(() => {
  let defaultRules: any = [];
  if (props.required) defaultRules = ValidationRules[`vrSingleFileRequired`];
  return [...defaultRules, ...props.rules];
});
</script>
