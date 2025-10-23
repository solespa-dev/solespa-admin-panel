<template>
  <div class="d-flex flex-column align-center">
    <h2 class="font-weight-semibold mt-4 text-center" v-if="name">
      {{ name }}
    </h2>
    <v-img style="width: 300px; height: 300px" :src="dataUrl"></v-img>
    <div class="d-flex gap-10 mb-4" v-if="!hideActions">
      <CHButton @click="print({ label: name })">Print</CHButton>
      <CHButton @click="download(`QRCODE-${name}`)">Download</CHButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  code: {
    type: [String, Function] as PropType<string | (() => string)>,
    required: true,
  },
  name: String,
  hideActions: Boolean,
});

const { dataUrl, print, download } = useQRCode(props.code, {
  errorCorrectionLevel: 'H',
  scale: 20,
});
</script>

<style lang="scss" scoped></style>
