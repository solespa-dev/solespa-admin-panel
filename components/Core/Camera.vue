<template>
  <v-card rounded="xl">
    <!-- <v-dialog v-model="dialogOpen" style="z-index: 2400">
      <StaffTaskReassignForm
        :item="reassignModel"
        :staffOptions="props.staffOptions"
        :close="() => (dialogOpen = false)"
      />
    </v-dialog> -->
    <v-card-title class="title px-0"> </v-card-title>
    <v-card-text class="c-dialog-body pt-0 px-0 pb-6">
      <div style="height: 320px">
        <div class="d-flex justify-center align-center w-100 h-100" v-if="!canCapture">
          <v-progress-circular :width="3" color="primary" indeterminate />
        </div>

        <v-img v-if="displayLastImagePreview" :src="props.lastImagePreview" />
        <Camera
          v-show="canCapture"
          v-else
          :style="`position:${canCapture ? 'relative' : 'absolute'}`"
          :resolution="{ width: 1080, height: 1080 }"
          ref="camera"
          autoplay
          @started="canCapture = true"
        />
      </div>
      <div class="d-flex justify-space-between w-100 mt-4">
        <div class="flex-1 pl-5 d-flex align-center">
          <v-img
            v-if="props.lastImagePreview"
            :src="props.lastImagePreview"
            max-height="48px"
            max-width="48px"
            style="border-radius: 150%"
            @click="displayLastImagePreview = !displayLastImagePreview"
          />
        </div>
        <v-btn
          @click="snapshot"
          icon="mdi-camera"
          size="x-large"
          flat
          color="primary"
          :disabled="!canCapture || props.disabled"
        />
        <div class="flex-1 pr-5"></div>
      </div>
    </v-card-text>
  </v-card>
</template>
<style lang="scss" scoped>
.c-dialog-body {
  max-height: 80vh;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
    .c-top {
      .c-service {
        width: 100%;
        overflow-x: auto;
        padding-bottom: 15px;
        border-bottom: 1px solid $grey-color;
        margin-top: 10px;
        .service {
          display: flex;
          gap: 16px;
          width: fit-content;
        }
      }
    }
    .c-bottom {
      display: flex;
      margin-top: 20px;
      gap: 24px;
    }
  }
}

.title {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  min-height: 55px;
  font-weight: bold;
  div {
    align-self: center;
  }
  .status {
    width: 18px;
    height: 18px;
    border-radius: 150%;
  }
}
.c-menu-content {
  border-radius: $secondary-border-radius !important;
  box-shadow: $primary-box-shadow !important;
}
</style>
<script setup lang="ts">
import Camera from "simple-vue-camera";

const value = defineModel("modelValue");
const emits = defineEmits(["capture"]);
const props = defineProps({ lastImagePreview: String, disabled: Boolean });

const camera = ref<InstanceType<typeof Camera>>();
const canCapture = ref(false);
const displayLastImagePreview = ref(false);

const snapshot = async () => {
  if (displayLastImagePreview.value) {
    displayLastImagePreview.value = false;
    return;
  }
  const blob = await camera.value?.snapshot();
  value.value = blob;
  emits("capture", blob);
};
</script>
