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
                      text="Export"
                      title="Export POS History"
                      :size="smAndDown ? 'small' : ''"
                      @confirm="handleExportHistory"
                    >
                      <div class="text-justify">Export POS History?</div>
                    </CHButtonConfirm>
                    <CHButtonConfirm
                      text="Reset"
                      color="error"
                      :disabled="!requiredResetConfirmation"
                      :size="smAndDown ? 'small' : ''"
                      variant="outlined"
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
      </div>
    </CHContainer>
  </CHCard>
</template>

<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';
import exportFromJSON from 'export-from-json';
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

const handleExportHistory = async () => {
  const data = await db.POSHistory.findAll();
  exportFromJSON({ data, fileName: 'pos-log', exportType: 'csv' });
  stack.pop();
};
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
</style>
