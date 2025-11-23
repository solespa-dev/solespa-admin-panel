<template>
  <CHCard rounded="xl">
    <CHContainer class="pb-1">
      <h3>Release On Hold</h3>
    </CHContainer>
    <v-card-text class="c-dialog-body px-4 px-md-8">
      <div class="dialog-body">
        <v-row class="px-md-6" dense>
          <v-col cols="12" class="col" sm="3">
            <div class="text-body-2">Order Date</div>
            <div class="font-weight-semibold mb-3">
              {{ $dayjs(props.item?.createdAt).format('DD.MM.YYYY') }}
            </div>
          </v-col>
          <v-col cols="12" class="col" sm="5">
            <div class="text-body-2">Estimate Release Before</div>
            <div class="font-weight-semibold mb-3">
              {{ $dayjs(props.item?.estDueAt).format('DD.MM.YYYY') }}
            </div>
          </v-col>

          <v-col cols="12" class="col" sm="3">
            <div class="text-body-2">Delay</div>
            <div
              class="font-weight-semibold mb-3"
              v-if="$dayjs(props.item?.estDueAt).isBefore($dayjs())"
            >
              {{ $dayjs().diff($dayjs(props.item?.estDueAt), 'day') }} days
            </div>
            <div v-else class="font-weight-semibold mb-2">Within Deadline</div>
          </v-col>
          <v-col cols="12" class="col">
            <PendingListOnHoldBar :onHold="props.item" readOnly />
          </v-col>

          <v-col cols="12" class="col">
            <OrderDetailItemRemark
              class="action-bar w-100 mt-2"
              :orderItemId="props.item?.orderItem?.id"
              :orderId="props.item?.orderItem?.order?.id"
              default-keep
            />
          </v-col>

          <v-col class="col mt-1">
            <div :class="{ 'c-images': _isEmpty(item?.imageKeys) }">
              <div class="mx-1" v-if="_isEmpty(item?.imageKeys)">
                <StaffPortalOrderItemImageUploader
                  v-model="imageKeys"
                  v-model:loading="uploading"
                />
              </div>
              <div
                class="text-disabled text-body-2"
                v-else-if="_isEmpty(item?.imageKeys)"
                style="min-height: 70px"
              >
                Empty
              </div>
              <div class="d-flex overflow-x-auto gap-10" v-else>
                <div
                  v-for="image in item?.imageKeys"
                  style="min-width: 140px"
                  class="rounded-lg overflow-hidden"
                >
                  <CoreImage :image :images="item?.imageKeys" />
                </div>
              </div>
              <div
                v-if="!_isEmpty(item?.imageKeys)"
                class="mt-1 d-flex gap-10 text-body-2"
              >
                <div>
                  <v-icon size="16">mdi-camera-outline</v-icon>
                  by:
                </div>
                {{ item?.photoPIC?.name }}
              </div>
              <div
                class="d-flex justify-end mt-2"
                v-if="_isEmpty(item?.imageKeys)"
              >
                <CHButton @click="handleUpload" :loading="uploading">
                  Upload
                </CHButton>
              </div>
            </div>
          </v-col>

          <v-col cols="12" class="col">
            <div class="body-1 mt-4 text-center">
              Insert this task into
              <span class="subtitle-2">nearest available schedule</span>? <br />
              This action will update estimated due date of the upcoming task.
            </div>
          </v-col>
        </v-row>
      </div>
    </v-card-text>

    <v-card-actions
      class="px-4 px-md-8 pt-6 pb-6 pb-md-8 d-flex justify-center w-100"
    >
      <CHButtonConfirm
        title="Release Confirmation"
        @confirm="handleConfirm"
        :disabled="props.item?.releasedAt"
        v-if="!props.item?.releasedAt"
      >
        <template #activator="{ props: activator }">
          <CHButton v-bind="activator" :loading="pending">Release</CHButton>
        </template>
      </CHButtonConfirm>
      <CHButtonConfirm
        title="Revert Confirmation"
        @confirm="handleRevertRelease"
        v-else-if="revertable == 'true'"
      >
        <template #activator="{ props: activator }">
          <CHButton v-bind="activator" :loading="pending">Revert</CHButton>
        </template>
      </CHButtonConfirm>
      <div v-else class="text-error font-weight-semibold">Not Revertable</div>
    </v-card-actions>
  </CHCard>
</template>

<script setup lang="ts">
import type { OnHoldDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<OnHoldDTO>,
});
const emits = defineEmits(['close']);

const stack = useStackState();

const { smAndDown } = useMediaQuery();
const snackbar = useSnackbar();

const pending = ref(false);

const imageKeys = ref([]);
const uploading = ref(false);

const snakbar = useSnackbar();

const handleUpload = async () => {
  if (imageKeys?.value.length <= 0) return;

  await usePatchFetch(`/on-hold/image/${props.item?.id}`, {
    body: { imageKeys: imageKeys.value },
    onSuccess: () => {
      snakbar.success('Image uploaded, thanks!');
      stack.pop();
    },
  });
};

const { data: revertable } = useCachedGetFetch(
  () => `/on-hold/check-revertable/${props.item?.id}`
);

const handleConfirm = async () => {
  pending.value = true;
  await usePatchFetch(`/on-hold/release/${props.item?.id}`, {
    onSuccess: () => {
      snackbar.success('On Hold Task Released');
      stack.pop();
    },
  });
  pending.value = false;
};

const handleRevertRelease = async () => {
  pending.value = true;
  await usePatchFetch(`/on-hold/revert-release/${props.item?.id}`, {
    onSuccess: () => {
      snackbar.success('On Hold Task Reverted');
      stack.pop();
    },
  });
  pending.value = false;
};
</script>

<style lang="scss" scoped>
.c-dialog-body {
  max-height: 80vh;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
  }
}

.title {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  @extend .title-3;
  min-height: 55px;
  background-color: $primary-bg-color;
  color: $primary-text-color;
  font-weight: bold;
  div {
    align-self: center;
  }
}

.c-images {
  border-radius: $secondary-border-radius;
  border: 1px solid $primary-border-color;
  padding: 8px 10px;
}
</style>
