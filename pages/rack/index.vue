<template>
  <CHCard class="h-100 d-flex flex-column overflow-hidden">
    <CHContainer width-free>
      <div class="d-flex justify-space-between align-center">
        <h3 class="font-weight-semibold">Rack</h3>
        <CHButton @click="handleUpsert"> New Rack</CHButton>
      </div>
    </CHContainer>
    <CHContainer class="overflow-auto pt-0 d-flex gap-15" width-free>
      <div
        v-for="(rack, index) in data"
        :key="`${rack?.id}-${index}`"
        class="d-flex flex-column c-rack pb"
      >
        <div class="d-flex justify-space-between mb-3 gap-10">
          <div class="d-flex gap-5 mt-2">
            <h3 class="font-weight-semibold">
              {{ rack.prefix }}. {{ rack.name }}
              <CHDialog>
                <template #activator="{ props }">
                  <v-btn v-bind="props" icon size="28" variant="text">
                    <Icon
                      name="material-symbols:qr-code-rounded"
                      size="18"
                    ></Icon>
                  </v-btn>
                </template>
                <CHCard>
                  <CHContainer>
                    <QRCode :code="`rack-${rack.id}`" :name="rack.name" />
                  </CHContainer>
                </CHCard>
              </CHDialog>
            </h3>
          </div>
          <CHButton @click="handleUpsert(rack)">Edit</CHButton>
        </div>
        <Rack
          :rack="rack"
          :rows="rack.rackRows"
          class="pb-6"
          :items="orderItem?.filter(x => x.rackRow?.rack?.id === rack.id)"
        >
          <template #label="{ row, label }">
            <CHDialog>
              <template #activator="{ props }">
                <v-btn v-bind="props" icon size="28" variant="text">
                  <Icon
                    name="material-symbols:qr-code-rounded"
                    size="18"
                  ></Icon>
                </v-btn>
              </template>

              <CHCard>
                <CHContainer>
                  <QRCode
                    :code="`rack-${rack.id}-row-${row.id}`"
                    :name="`${rack.name} (${label})`"
                  ></QRCode>
                </CHContainer>
              </CHCard>
            </CHDialog>
          </template>
        </Rack>
      </div>
    </CHContainer>
  </CHCard>
  <CHDialog v-model="rackForm" width="1000">
    <RackForm></RackForm>
  </CHDialog>
</template>

<script lang="ts" setup>
import type { OrderItemDTO, RackDTO } from '@stealzone/shared';

const { pKey } = usePage({ key: 'rack' });

const rackForm = ref(false);

const { setForm } = useForm({ key: pKey });
const handleUpsert = (item: RackDTO) => {
  rackForm.value = true;
  setForm(item);
};

const reg = useRefreshState('rack');
const { data } = useCachedGetFetch<RackDTO[]>('/rack', {
  query: { limit: -1, sortBy: JSON.stringify([{ key: 'prefix', order: 'asc' }]) },
  watch: [reg.state],
});

const regOrderItem = useRefreshState('order-item');
const { data: orderItem } = useCachedGetFetch<OrderItemDTO[]>(
  '/order-item/in-rack',
  { watch: [regOrderItem.state] }
);
</script>

<style lang="scss" scoped>
.c-rack {
  width: 80vw;
  min-width: 80vw;
  @media screen and (min-width: $md) {
    min-width: unset;
    max-width: 720px;
    width: 45vw;
  }
}
</style>
