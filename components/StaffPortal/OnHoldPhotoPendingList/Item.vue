<template>
  <CHContainer :class="['c-task-bar']">
    <div :class="['c-on-hold-code-bar']">
      <div class="c-identity">
        <div class="title-3">
          #{{ props.onHold?.orderItem?.order?.no }} -
          {{ props.onHold?.orderItem?.no }}
          {{ props.onHold?.orderItem?.itemCategory?.name }}
        </div>
      </div>
      <div class="title-4 mt-2">
        {{ props.onHold?.serviceOption?.service?.name }}
        <span
          class="body-2"
          v-if="props.onHold?.serviceOption?.service.enableOption"
        >
          - {{ props.onHold?.serviceOption?.name }}
        </span>
      </div>
      <div class="text-caption rack-text mt-1">
        {{
          props?.onHold?.orderItem?.rackRow
            ? `${props?.onHold?.orderItem?.rackRow?.rack?.name ?? ''} ${props?.onHold?.orderItem?.rackRow?.name ?? ''}`
            : 'Off Rack'
        }}
      </div>
    </div>
    <div>
      <CHDialog width="700">
        <template #activator="{ props: attr }">
          <v-btn
            icon="mdi-camera-outline"
            v-bind="attr"
            color="primary"
          ></v-btn>
        </template>
        <CHCard>
          <CHContainer class="bg-primary">
            <div class="font-weight-semibold text-body-1 text-white">
              #{{ onHold?.orderItem?.order?.no }} - {{ onHold?.orderItem?.no }}
            </div>
          </CHContainer>
          <CHContainer>
            <OrderDetailItemRemark
              class="action-bar w-100 mb-4"
              :orderItemId="onHold?.orderItem?.id"
              :orderId="onHold?.orderItem?.order?.id"
              default-keep
            />
            <StaffPortalOrderItemImageUploader
              v-model="imageKeys"
              v-model:loading="uploading"
              :size="160"
              :disabled="uploading"
            />

            <div class="d-flex justify-space-between align-center mt-4 mb-1">
              <div>
                {{ onHold?.serviceOption?.service?.name }}
                <div
                  class="body-2"
                  v-if="onHold?.serviceOption?.service.enableOption"
                >
                  {{ onHold?.serviceOption?.name }}
                </div>
              </div>

              <CHButton
                @click="handleUpload"
                :loading="uploading"
                :disabled="imageKeys.length < 1"
              >
                Upload
              </CHButton>
            </div>
          </CHContainer>
        </CHCard>
      </CHDialog>
    </div>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-task-bar {
  border-bottom: 1px solid $grey-color !important;
  padding-bottom: 15px;
  padding-top: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .c-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
  }
}

.c-info {
  border: 1px solid $grey-dark-color;
  border-radius: 8px;
  padding: 4px 12px;
  width: 100%;
  margin-top: 12px;
}

.c-remark-remind {
  background-color: red;
  border-radius: 150%;
  width: 12px;
  height: 12px;
}

.rack-text {
  position: relative;
  padding-left: 8px;
  margin-top: 2px;
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 3px;
    height: 100%;
    background-color: $primary-color;
  }
}
</style>
<script lang="ts" setup>
import type { OnHoldDTO } from '@stealzone/shared';

const props = defineProps({ onHold: Object as PropType<OnHoldDTO> });

const imageKeys = ref([]);
const uploading = ref(false);

const snakbar = useSnackbar();
const stack = useStackState();

const handleUpload = async () => {
  if (imageKeys?.value.length <= 0) return;

  await usePatchFetch(`/on-hold/image/${props.onHold?.id}`, {
    body: { imageKeys: imageKeys.value },
    onSuccess: () => {
      snakbar.success('Image uploaded, thanks!');
      imageKeys.value = [];
      stack.pop();
    },
  });
};
</script>
