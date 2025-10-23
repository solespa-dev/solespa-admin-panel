<template>
  <CHCard class="c-pos-service">
    <CHContainer
      class="c-service-body ma-0 py-0"
      v-if="!_isEmpty(order.orderItem)"
      width-free
    >
      <POSServiceItemIndex @confirm="handleChangeItemCategory" />
      <div class="c-service-option">
        <CHContainer class="c-service-action pb-2 pb-sm-3" width-free>
          <CHInputText
            class="flex-1"
            placeholder="Remark"
            v-model="targetOrderItem.remark"
            hide-details
            density="compact"
            v-if="!hideRemark"
          />
          <div class="d-flex align-center justify-end gap-15">
            <div class="c-express pr-1">
              <div>Express</div>
              <CHInputSwitch
                v-model="targetOrderItem.isExpress"
                inset
                hideDetails
                hideLabel
                :disabled="!expressible"
              />
            </div>
            <v-divider vertical></v-divider>
            <CHDialog width="90dvw">
              <template #activator="{ props: activator }">
                <div class="d-flex h-100 align-center" v-bind="activator">
                  <v-btn class="" size="32" icon flat variant="text">
                    <Icon
                      size="20"
                      name="material-symbols:fullscreen-rounded"
                    />
                  </v-btn>
                </div>
              </template>
              <div class="c-dialog">
                <POSServiceOption max-height="90dvh" />
              </div>
            </CHDialog>
            <v-menu
              :close-on-content-click="false"
              location="left center"
              v-if="!hideSetting"
            >
              <template #activator="{ props: activator }">
                <v-btn v-bind="activator" size="32" icon flat variant="text">
                  <Icon
                    size="20"
                    name="material-symbols:settings-outline-rounded"
                  />
                </v-btn>
              </template>
              <CHCard>
                <CHContainer>
                  <div class="d-flex gap-10 align-center justify-end">
                    <div v-if="historyDate" class="d-flex align-center gap-10">
                      <v-btn
                        icon
                        variant="text"
                        size="28"
                        @click="$emit('backward')"
                        :disabled="disabledBackward"
                      >
                        <v-icon size="24">mdi-chevron-left</v-icon>
                      </v-btn>
                      <div class="text-body-1">{{ historyDate }}</div>
                      <v-btn
                        icon
                        variant="text"
                        size="28"
                        @click="$emit('forward')"
                        :disabled="disabledForward"
                      >
                        <v-icon size="24">mdi-chevron-right</v-icon>
                      </v-btn>
                    </div>
                    <CHButtonConfirm
                      button="Export"
                      title="Export POS History"
                      :size="smAndDown ? 'small' : ''"
                      @confirm="handleExportHistory"
                    >
                      <div class="text-justify">Export POS History?</div>
                    </CHButtonConfirm>
                    <CHButtonConfirm
                      button="Reset"
                      button-color="error"
                      button-variant="outlined"
                      :disabled="!requiredResetConfirmation"
                      :size="smAndDown ? 'small' : ''"
                      @confirm="handleResetOrderItem"
                    >
                      <div class="text-justify">
                        Are you sure you want to reset?
                        <b>This action cannot be undone</b>.
                      </div>
                    </CHButtonConfirm>
                  </div>
                </CHContainer>
              </CHCard>
            </v-menu>
          </div>
        </CHContainer>
        <POSServiceOption />

        <CHContainer class="c-service-estimation" v-if="!hideEstimator">
          <div class="d-flex gap-10 flex-wrap">
            <div
              class="d-flex gap-5 text-body-2 flex-column flex-1"
              style="min-width: 250px"
            >
              <div size="small" color="primary" class="mb-1 chip text-caption">
                Based on history
              </div>
              <div class="ml-2 d-flex justify-space-between">
                <div>This Item:</div>
                <div v-if="_isEmpty(historyEstimation)">-</div>
                <div v-else class="font-weight-semibold">
                  {{
                    $dayjs()
                      .add(historyEstimation![0].avg, 'day')
                      .format('DD.MM.YYYY')
                  }}
                  ({{ historyEstimation![0].avg }} d)
                </div>
              </div>
            </div>

            <div
              class="d-flex gap-5 text-body-2 flex-column rounded-lg flex-1"
              v-ripple
              @click="handleRealtimeEstimation"
              style="min-width: 280px"
            >
              <div
                :class="[
                  'd-flex gap-10 align-center mb-1 realtime-label text-caption',
                  { updatable: changed },
                ]"
              >
                <div size="small" color="primary" class="chip flex-1">
                  Real-time estimation
                </div>

                <div v-if="changed" class="mr-3" style="line-height: 100%">
                  Click to update
                </div>
                <div v-else class="mr-3" style="line-height: 100%">Updated</div>
              </div>

              <div class="ml-2 d-flex justify-space-between">
                <div>This Item:</div>

                <v-progress-circular
                  v-if="pending"
                  size="14"
                  indeterminate
                  width="3"
                />
                <div v-else-if="(realtimeEstimation ?? [])?.length < index + 1">
                  -
                </div>
                <div v-else class="font-weight-semibold">
                  {{ $dayjs(realtimeEstimation![index]).format('DD.MM.YYYY') }}
                  ({{
                    $dayjs(realtimeEstimation![index]).diff($dayjs(), 'day')
                  }}
                  d)
                </div>
              </div>
              <div class="ml-2 d-flex justify-space-between">
                <div>All Item:</div>
                <v-progress-circular
                  v-if="pending"
                  size="14"
                  indeterminate
                  width="3"
                />
                <div v-else-if="_isEmpty(realtimeEstimation)">-</div>
                <div v-else class="font-weight-semibold">
                  {{ $dayjs(allItemCollectionDate).format('DD.MM.YYYY') }}
                  ({{ $dayjs(allItemCollectionDate).diff($dayjs(), 'day') }} d)
                </div>
              </div>
            </div>
          </div>
        </CHContainer>
      </div>
    </CHContainer>
  </CHCard>
</template>

<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';
const { smAndDown } = useMediaQuery();

const props = defineProps({
  orderItem: Array,
  hideRestore: Boolean,
  customTitle: String,
  historyDate: String,
  disabledForward: Boolean,
  disabledBackward: Boolean,
  hideRemark: Boolean,
  hideSetting: Boolean,
  hideEstimator: Boolean,
});
const { data: itemCategoryOption } = useCachedGetFetch<ItemCategoryDTO[]>(
  '/item-category/options'
);

const tab = ref();

const { index, order, currentOrderItem } = usePOS();

const title = computed(() => props.customTitle ?? 'Point of Sale');

const firstItemCategoryOption = computed(() =>
  _isArray(itemCategoryOption.value) && !_isEmpty(itemCategoryOption.value)
    ? itemCategoryOption.value[0]
    : {}
);

watch(itemCategoryOption, x => {
  if (!_isEmpty(x) && _isEmpty(order.value.orderItem)) {
  }
});

const emptyOrderItem = {
  itemCategory: firstItemCategoryOption.value,
  serviceOption: [],
  remark: '',
  isExpress: false,
};

const targetOrderItem = computed(() => order.value.orderItem[index.value]);

// auto select the first item category
// if (_isEmpty(targetOrderItem.value.itemCategory))
//   targetOrderItem.value.itemCategory = _pick(firstItemCategoryOption.value, [
//     'id',
//     'name',
//   ]);

// COMPUTED =================================================================

const requiredResetConfirmation = computed(
  () => !_isEmpty(targetOrderItem.value?.serviceOption)
);

const selectedItemCategory = computed(() =>
  itemCategoryOption.value?.find(
    x => targetOrderItem.value?.itemCategory?.id == x?.id
  )
);

const serviceIdsSelected = computed(() =>
  (targetOrderItem.value?.serviceOption ?? []).map(x => x.service.id)
);
const serviceOptionIdsSelected = computed(() =>
  (targetOrderItem.value?.serviceOption ?? []).map(x => x.id)
);

const expressible = computed(
  () =>
    targetOrderItem.value.serviceOption?.find(x => !x.expressible) == undefined
);

// METHOD =================================================================

const stack = useStackState();

const handleChangeItemCategory = (itemCategory: ItemCategoryDTO) => {
  if (requiredResetConfirmation) {
    targetOrderItem.value.serviceOption = [];
    stack.pop();
  }
  currentOrderItem.value.value.itemCategory = itemCategory;
};

const handleResetOrderItem = () => {
  order.value.orderItem[index.value] = _cloneDeep(emptyOrderItem);
  stack.pop();
};

const db = useDB();

const { exportCSV } = useCSV();

const handleExportHistory = async () => {
  const data = await db.POSHistory.findAll();
  exportCSV(data, { filename: 'pos-log' });
  stack.pop();
};

// estimation ---------------------------------------------------------------

const key = 'service-option/time-estimation/by-combination';
const { data: historyEstimation } = useCachedGetFetch<
  { avg: number; exptCompleteWithins: number[] }[]
>(key, key, {
  query: () => ({
    serviceOptionIds: JSON.stringify(currentOrderItem.value.serviceOptionIds),
  }),
  watch: [currentOrderItem],
});

const realtimeEstimation = ref<number[]>();

const pending = ref(false);
const changed = ref(false);

const handleRealtimeEstimation = async () => {
  pending.value = true;
  realtimeEstimation.value = await useGetFetch<number[]>(
    'staff-task/estimate-collection-date',
    {
      query: {
        order: {
          orderItem: order.value?.orderItem?.map(x => ({
            id: x.id,
            itemCategory: _pick(x?.itemCategory, ['id']),
            serviceOption: x.serviceOption?.map(y => ({ id: y.id })),
            isExpress: x.isExpress,
          })),
        },
      },
    }
  );
  pending.value = false;
  changed.value = false;
};

watch(
  () => order.value.orderItem,
  () => (changed.value = true),
  { deep: true }
);

const allItemCollectionDate = computed(() => _max(realtimeEstimation.value));
</script>

<style lang="scss">
.c-pos-service {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .c-service-body {
    display: flex;
    height: 100%;
    overflow: hidden;
    padding-right: 0;

    .c-service-option {
      display: flex;
      flex-direction: column;
      width: 100%;

      &:focus {
        outline: none;
      }

      .c-item-category-option {
        display: flex;
        width: 100%;
        gap: 16px;
      }
    }
  }

  .c-service-action {
    display: flex;
    width: 100%;
    gap: 10px 20px;
    border-bottom: 1px solid $grey-color;
    padding-top: 15px;
    padding-bottom: 15px;
    flex-direction: column;

    @media screen and (min-width: 560px) {
      align-items: center;
      flex-direction: row;
    }

    .c-express {
      @extend .subtitle-1;
      display: flex;
      align-items: center;
      align-items: center;
      gap: 5px;
    }
  }
}

.pos-service-btn-remove {
  border-radius: 50%;
  background-color: $black-color;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  width: 16px;
  height: 16px;

  @media screen and (min-width: $xs) {
    width: 18px;
    height: 18px;
  }

  @media screen and (min-width: $md) {
    width: 21px;
    height: 21px;
  }

  @media screen and (min-width: $lg) {
    width: 23px;
    height: 23px;
  }

  @media screen and (min-width: $xl) {
    width: 27px;
    height: 27px;
  }
}

.c-dialog {
  background-color: white;
  border-radius: $secondary-border-radius;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 90dvh;

  > div {
    padding: 20px 10px 5px;
  }
}

.c-service-estimation {
  border-top: 1px solid $grey-color;
  .realtime-label {
    background-color: $light-green-color;
    color: $success-dark-color;
    border-radius: 150px;
  }

  .chip {
    background-color: $primary-light-color;
    color: $primary-color;
    border-radius: 150px;
    padding: 0 12px;
    height: 24px;
    display: flex;
    align-items: center;
    line-height: 100%;
  }

  .updatable {
    background-color: $warning-color;
    color: $warning-dark-color !important;
  }
}
</style>
