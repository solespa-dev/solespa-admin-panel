<template>
  <div class="d-flex flex-column align-center justify-center">
    <CoreQRScanner
      @click="paused = false"
      v-model:paused="paused"
      @detect="handleDetect"
      :height="280"
      :width="280"
    />
    <v-row dense class="mt-4 w-100">
      <v-col cols="7">
        <CHInputSelect
          v-model="rack"
          hide-details
          class="w-100"
          :useOptions="useRackOptions"
          label="Rack"
          :return-object="false"
        ></CHInputSelect>
      </v-col>
      <v-col cols="5">
        <CHInputSelect
          v-model="row"
          hide-details
          class="w-100"
          :useOptions="
            () => useRackRowOptions({ filter: () => ({ rack: { id: rack } }) })
          "
          :disabled="!rack"
          label="Row"
          :return-object="false"
        ></CHInputSelect>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({ defaultRackId: Number });

const paused = ref();

const rack = defineModel('rack');
const row = defineModel('row');

watch(
  () => props.defaultRackId,
  () => (rack.value = props.defaultRackId),
  { immediate: true }
);

const isDetected = ref(false);
const handleDetect = (item: any) => {
  isDetected.value = true;
  const [_rack, _row] = item?.replace('rack-', '').split('-row-');
  rack.value = _toNumber(_rack);
  if (_row) row.value = _toNumber(_row);
};

watch(rack, () => {
  if (isDetected.value) return;
  row.value = null;
});
</script>

<style lang="scss" scoped></style>
