<template>
  <CHDialog v-model="dialog">
    <template #activator="{ props }">
      <CHContainer v-bind="props" :class="['c-task-bar']" v-ripple="!disabled">
        <div class="d-flex justify-space-between align-center h-100">
          <div class="d-flex flex-column">
            <div class="d-flex gap-8 align-center">
              <div class="title-2">
                # {{ item?.no }} - {{ item?.itemCategory.name }}
              </div>
              <Icon
                v-if="item?.isExpress"
                name="fluent:flash-32-filled"
                style="color: #fbc02d"
                size="18"
              />
              <Icon
                v-if="item?.hasRemark"
                class="text-red"
                size="18"
                name="material-symbols:mark-unread-chat-alt-rounded"
              />
            </div>
          </div>
          <div class="d-flex align-center h-100 gap-5" style="max-width: 50%">
            <div class="d-flex gap-5">
              <CoreChip :type="status.type">{{ status.value }}</CoreChip>
            </div>
          </div>
        </div>
        <div class="text-caption mt-1" v-if="_isEmpty(item.mainImageKeys)">
          Required take photo
        </div>
        <div v-else class="text-caption mt-1 d-flex align-center gap-5">
          <Icon
            name="material-symbols:check-circle-rounded"
            class="text-success"
            size="12"
          ></Icon>
          <div>Photo Taken</div>
        </div>

        <div class="text-caption mt-1" v-if="_isEmpty(item.rackRow)">
          Required to rack
        </div>
        <div v-else class="text-caption mt-1 d-flex align-center gap-5">
          <Icon
            name="material-symbols:check-circle-rounded"
            class="text-success"
            size="12"
          ></Icon>
          <div>
            In Rack - {{ item.rackRow?.rack?.name }} {{ item.rackRow?.name }}
          </div>
        </div>
      </CHContainer>
    </template>
    <CHCard>
      <CHForm :ch-key="pKey" h-fit-content @submit="dialog = false">
        <v-col cols="12">
          <h3 class="font-weight-semibold">
            #{{ item?.order?.no }} {{ item?.no }} -
            {{ item?.itemCategory.name }}
          </h3>
        </v-col>
        <v-col>
          <v-stepper
            editable
            v-model="step"
            flat
            :elevation="0"
            class="text-body-2"
          >
            <v-stepper-header>
              <v-stepper-item
                title="Photo"
                value="1"
                color="primary"
                class="pl-3 py-5"
                :ripple="false"
              />
              <v-divider></v-divider>
              <v-stepper-item
                title="To Rack"
                value="2"
                color="primary"
                class="pr-3 py-5"
                :ripple="false"
                :disabled="_isEmpty(form.mainImageKeys)"
              />
            </v-stepper-header>
          </v-stepper>

          <v-window v-model="step">
            <v-window-item value="1" class="pa-1">
              <keep-alive>
                <StaffPortalOrderItemImageUploader
                  v-model="form.mainImageKeys"
                  :imageLimit="1"
                />
              </keep-alive>
            </v-window-item>
            <v-window-item
              value="2"
              class="pa-1"
              :disabled="_isEmpty(form.mainImageKeys)"
            >
              <StaffPortalRackScanner
                :defaultRackId="rackId"
                v-model:row="rackRowId"
              />
            </v-window-item>
          </v-window>
        </v-col>
      </CHForm>
    </CHCard>
  </CHDialog>
</template>

<script lang="ts" setup>
import type { OrderItemDTO, OrderItemStatus } from '@stealzone/shared';

const props = defineProps({
  item: { type: Object as PropType<OrderItemDTO>, required: true },
  disabled: Boolean,
});
const { orderItemConvertor } = useStatus();

const dialog = ref();
const step = ref(0);
const loading = ref(false);

const status = computed(() =>
  orderItemConvertor(props.item?.status as OrderItemStatus)
);

const rackId = computed({
  get: () => form.value?.rackRow?.rack?.id,
  set: (x: number) => {
    if (x) form.value.rackRow.rack = { id: x };
  },
});

const rackRowId = computed({
  get: () => form.value.rackRow?.id,
  set: (x: number) => {
    if (x) form.value.rackRow = { id: x };
  },
});

const pKey = 'order-item/pending-arrange';
const { form, setForm } = useForm<OrderItemDTO>({
  key: pKey,
  url: 'order-item/to-arrange',
  appearance: { header: false },
});

watch(dialog, x => {
  if (x) setForm(props.item);
});

watch(
  () => form.value.mainImageKeys,
  x => {
    if (!_isEmpty(x)) {
      step.value = 1;
      loading.value = false;
    }
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.c-task-bar {
  border-bottom: 1px solid $grey-color;
  padding-bottom: 15px;
  padding-top: 15px;
  &:last-child {
    border-bottom: none;
  }
  .c-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
  }
}

.c-remark-remind {
  background-color: red;
  border-radius: 150%;
  width: 12px;
  height: 12px;
}
</style>
