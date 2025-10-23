<template>
  <CHCard class="c-rack-manager">
    <CHForm
      :ch-key="pKey"
      :disabled="_isEmpty(form.selected) && !orderItem"
      layout="unset"
      class="h-100"
    >
      <template #footer-prepend>
        <CHDialog>
          <template #activator="{ props: activator }">
            <v-btn
              class="d-flex gap-10 align-center h-100"
              variant="text"
              v-bind="activator"
            >
              <Icon
                name="material-symbols-light:pin-drop-rounded"
                size="18"
              ></Icon>
              <div class="text-capitalize text-body-2">Rack Map</div>
            </v-btn>
          </template>
          <CHCard>
            <CHContainer>
              <h3>Rack Map</h3>
              <v-img src="/rack-map.jpg"></v-img>
            </CHContainer>
          </CHCard>
        </CHDialog>
      </template>
      <v-row dense class="pa-4 h-100">
        <v-col cols="12">
          <div class="d-flex gap-10">
            <CoreQRScanner
              :width="140"
              :height="140"
              @detect="handleDetect"
            ></CoreQRScanner>
            <div class="flex-1 d-flex flex-column gap-15">
              <div>
                <CHInputSelect
                  v-model="rack"
                  hide-details
                  class="w-100"
                  :useOptions="useRackOptions"
                  label="Rack"
                  :return-object="false"
                  required
                ></CHInputSelect>
              </div>
              <div>
                <CHInputSelect
                  v-model="form.rowId"
                  hide-details
                  class="w-100"
                  label="Row"
                  :return-object="false"
                  :useOptions="
                    () =>
                      useRackRowOptions({
                        filter: () => ({ rack: { id: rack } }),
                      })
                  "
                  :disabled="!rack"
                  required
                ></CHInputSelect>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12">
          <div class="d-flex justify-space-between mt-1">
            <div class="d-flex text-body-2 align-center" style="gap: 5px 10px">
              <div>Rack:</div>
              <div class="d-flex flex-wrap gap-10">
                <CoreChip
                  v-for="status in rowInfo?.statusAccepted"
                  :type="orderItemConvertor(status).type"
                  style="width: fit-content"
                >
                  {{ orderItemConvertor(status).value }}
                </CoreChip>
              </div>
            </div>
            <div
              :class="[
                'd-flex text-body-2 align-center',
                {
                  'text-error':
                    (rowInfo?.capacity ?? 0) > -1 &&
                    (rowInfo?.totalOccupancy ?? 0) + form.selected.length >
                      (rowInfo?.capacity ?? 0),
                },
              ]"
              style="gap: 5px 10px"
            >
              <div>Cap.</div>
              <div class="d-flex gap-5 align-center">
                <div>
                  {{ (rowInfo?.totalOccupancy ?? 0) + form.selected.length }}
                </div>
                <div>/</div>
                <div v-if="(rowInfo?.capacity ?? 0) > -1">
                  {{ rowInfo?.capacity ?? '-' }}
                </div>
                <Icon v-else name="ri:infinity-fill"></Icon>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12" v-if="!orderItem">
          <div class="d-flex justify-space-between align-baseline">
            <h3 class="font-weight-semibold mt-2">Off Rack Items</h3>
            <div class="text-caption">
              (Selected : {{ form.selected.length ?? 0 }})
            </div>
          </div>
        </v-col>
        <v-col cols="12" v-if="!orderItem">
          <div class="d-flex mb-3 align-center">
            <CHInputCheckbox v-model="allSelected" />
            <CHInputSearch
              v-model="search"
              :returnObject="false"
              class="flex-1 ml-1"
            />
          </div>
        </v-col>
        <v-col cols="12" v-if="!orderItem">
          <div
            class="d-flex w-100 mb-3"
            v-for="oi in filteredList"
            @click="handleSelect(oi.id)"
            :key="oi.id"
          >
            <CHInputCheckbox v-model="form.selected" :value="oi.id" />
            <div class="flex-1 d-flex gap-10 ml-1">
              <div class="c-image">
                <CHObject
                  class="image"
                  v-if="!_isEmpty(oi?.mainImageKeys)"
                  :objectKey="oi?.mainImageKeys[0]"
                  hide-action
                />
              </div>
              <div class="flex-1">
                <CoreChip :type="orderItemConvertor(oi?.status).type">
                  {{ orderItemConvertor(oi?.status).value }}
                </CoreChip>
                <div class="text-body-1 font-weight-semibold mt-2 ml-2">
                  #{{ oi?.no }}
                </div>
              </div>
            </div>
          </div>
        </v-col>
        <v-col v-if="orderItem">
          <div class="d-flex justify-space-between align-center mt-2">
            <div class="d-flex gap-8 align-center">
              <Icon
                class="text-success"
                name="material-symbols:check-circle-outline-rounded"
              ></Icon>
              <div class="text-body-2">Selected Item:</div>
            </div>
            <v-chip color="primary">
              <b># {{ orderItem?.order?.no }} {{ orderItem?.no }}</b>
            </v-chip>
          </div>
        </v-col>
      </v-row>
    </CHForm>
  </CHCard>
</template>

<script lang="ts" setup>
import type {
  OrderItemDTO,
  RackRowDTO,
  RackStoreItemDTO,
} from '@stealzone/shared';

const props = defineProps({ orderItem: Object as PropType<OrderItemDTO> });

const rack = ref();

const pKey = 'rack-manager';
const { form } = useForm<RackStoreItemDTO>({
  key: pKey,
  url: 'rack/store-items',
  defaultValue: { selected: [] },
  appearance: {
    header: { title: 'To Rack', noTitlePrefix: true },
    footer: { button: { save: 'Store' } },
  },
});

watch(
  () => props.orderItem,
  x => {
    if (x) form.value.selected = [x.id!];
  },
  { immediate: true }
);

const allSelected = computed({
  get: () => form.value.selected.length === filteredList.value?.length,
  set: val => {
    if (val) form.value.selected = filteredList.value?.map(x => x.id!) ?? [];
    else form.value.selected = [];
  },
});

const search = ref('');

const { orderItemConvertor } = useStatus();

const isDetected = ref(false);
const handleDetect = (item: any) => {
  isDetected.value = true;
  const [_rack, _row] = item?.replace('rack-', '').split('-row-');
  rack.value = _toNumber(_rack);
  if (_row) form.value.rowId = _toNumber(_row);
};

watch(rack, () => {
  if (isDetected.value) return;
  form.value.rowId = null;
});

const { data: rowInfo } = useCachedGetFetch<RackRowDTO>(
  'rack-info',
  () => `rack-row/one/${form.value.rowId}`,
  { watch: [() => form.value.rowId] }
);

const { data } = useCachedGetFetch<OrderItemDTO[]>(
  `order-item/off-rack/by-staff`
);

const filteredList = computed(() => {
  const searchText = search.value.toLowerCase()?.trim();
  if (_isEmpty(searchText)) return data.value;
  return data.value?.filter(item =>
    `#${item.no.toLowerCase()}`.includes(searchText)
  );
});

const handleSelect = (orderItemId?: number) => {
  if (orderItemId && !form.value.selected.includes(orderItemId))
    form.value.selected = Array.from(
      new Set([...form.value.selected, orderItemId])
    );
  else
    form.value.selected = form.value.selected.filter(id => id !== orderItemId);
};
</script>

<style lang="scss" scoped>
.c-rack-manager {
  height: 100%;
  .c-image {
    height: 100px;
    width: 100px;
    border-radius: 16px !important;
    overflow: hidden;
    .image {
      height: 100px;
      width: 100px;
    }
  }
}
</style>
