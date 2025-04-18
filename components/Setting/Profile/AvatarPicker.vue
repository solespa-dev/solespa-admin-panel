<template>
  <CHInputBaseContainer v-bind="{ value, ...props, label }">
    <template v-slot="attr">
      <div class="c-dropzone">
        <CHInputBaseDropzoneContainer :id="id" v-model="value">
          <template v-slot="{ src, extension }">
            <div class="c-image">
              <div class="image">
                <CoreDisplayResource
                  :src="src"
                  :extension="extension"
                  v-ripple
                  cover
                  height="130"
                />
              </div>
              <div class="icon">
                <v-icon size="18" color="white">mdi-upload</v-icon>
              </div>
            </div>
          </template>
        </CHInputBaseDropzoneContainer>
        <v-file-input
          v-bind="attr"
          :id="id"
          v-model="value"
          :rules="_rules"
          style="display: none"
          accept="image/png, image/gif, image/jpeg"
        />
      </div>
    </template>
  </CHInputBaseContainer>
</template>
<style lang="scss" scoped>
.c-dropzone {
  display: flex;
  justify-content: center;
  height: 130px;
  border-radius: 50%;
  margin-bottom: 24px;
  .c-image {
    width: 130px;
    height: 130px;
    position: relative;
    .image {
      width: 130px;
      height: 130px;
      border-radius: 50%;
      background-color: $grey-color;
      overflow: hidden;
      cursor: pointer;
    }
    .icon {
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      background-color: $primary-color;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      right: 5px;
      bottom: 5px;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ ...InputProps, modelValue: [File] });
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
