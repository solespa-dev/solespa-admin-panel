<template>
  <CHInputFileUploader
    :max="imageLimit"
    single-line
    v-model="value"
    :disabled
    v-model:loading="loading"
  >
    <template #optional-picker="{ addFiles }">
      <CHDialog width="320" v-if="value?.length < imageLimit" :disabled>
        <template #activator="{ props: activator }">
          <CHButton v-bind="activator">Camera</CHButton>
        </template>
        <CoreCamera
          @capture="x => addFiles(toFile(x))"
          :disabled="value.length > imageLimit"
          :lastImagePreview="lastImagePreview"
        />
      </CHDialog>
    </template>
  </CHInputFileUploader>
</template>

<script setup lang="ts">
const props = defineProps({
  imageList: Array,
  withPicker: Boolean,
  hideDisplay: Boolean,
  disabled: Boolean,
  size: { default: 160 },
});
const imageLimit = 14;
const value = defineModel({ default: [] });
const loading = defineModel('loading', { default: false });

const lastImagePreview = ref('');

const toFile = (blob: Blob) => {
  const name = Date.now();
  const file = new File([blob], `${name}.png`, {
    type: 'image/png',
    lastModified: Date.now(),
  });

  return [file];
};
</script>

<style lang="scss" scoped>
.image-list {
  width: 100%;
  overflow-x: auto;
  .picker {
    border: 3px dashed $grey-color;
    border-radius: $secondary-border-radius;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    .c-remove-btn {
      position: absolute;
      top: -1px;
      right: -1px;
      border-radius: 150%;
    }
    * {
      border-radius: $secondary-border-radius;
    }
  }
  .c-image {
    height: 160px;
    width: 160px;
    border-radius: $secondary-border-radius;
    * {
      border-radius: $secondary-border-radius;
    }
  }
  .image-zoom {
    height: 300px;
    width: 300px;
  }
}
</style>
