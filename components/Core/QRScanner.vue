<template>
  <div class="rounded-xl overflow-hidden">
    <qrcode-stream
      @detect="handleDetect"
      :paused="paused"
      :style="{ height: `${props.height}px`, width: `${props.width}px` }"
    />
  </div>
</template>

<style lang="scss" scoped></style>
<script setup lang="ts">
import { QrcodeStream } from 'vue-qrcode-reader';
const paused = defineModel<boolean>('paused');
const props = defineProps({
  height: { default: 320 },
  width: { default: 320 },
});
const emits = defineEmits(['detect']);
const handleDetect = x => {
  if (_isArray(x) && !_isEmpty(x)) emits('detect', x[0].rawValue);
  // paused.value = true;
};
</script>
