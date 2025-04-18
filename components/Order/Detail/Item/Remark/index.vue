<template>
  <div
    :class="[
      'c-remark',
      { 'c-remark-keep': keep, 'remark-white': props.white },
    ]"
  >
    <div class="d-flex justify-space-between align-center">
      <div class="d-flex gap-10 align-center">
        <div :class="[keep ? 'title-3' : 'title-3']">Remark</div>
        <div v-if="totalRemark > 0" class="c-total-remark caption">
          {{ totalRemark }}
        </div>
      </div>
      <v-btn
        flat
        icon
        color="primary"
        variant="text"
        size="28"
        @click="handleKeep"
      >
        <v-icon color="primary" size="20">mdi-pencil</v-icon>
      </v-btn>
    </div>
    <div
      class="pa-2 d-flex flex-column gap-8 pr-0"
      v-if="props.firstRemark?.remark || !_isEmpty(filtedRemark)"
    >
      <OrderDetailItemRemarkItem
        v-for="item in _orderBy(filtedRemark, 'createdAt', 'desc')"
        :id="item?.id"
        :order-item="item?.orderItem"
        :created-at="item?.createdAt"
        :staff="item?.staff"
        :remark="item?.remark"
        :hideDelete="keep"
        :white="props.white"
      />

      <OrderDetailItemRemarkItem
        v-if="props.firstRemark?.remark"
        :created-at="props.firstRemark?.createdAt"
        :staff="props.firstRemark?.staff"
        :remark="props.firstRemark?.remark"
        hideDelete
      />
    </div>
    <v-slide-y-transition>
      <div
        class="d-flex justify-end mt-3 mb-2 align-center gap-10"
        v-if="!keep"
      >
        <CHInputText
          placeholder="Remark"
          hide-details
          v-model="newRemark"
          density="compact"
        />
        <v-btn flat color="primary" icon size="36" @click="handleAddRemark">
          <v-icon size="18">mdi-tag-plus-outline</v-icon>
        </v-btn>
      </div>
    </v-slide-y-transition>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemRemarkDTO } from '@stealzone/shared';

const props = defineProps({
  orderItemId: Number,
  orderId: Number,
  firstRemark: Object,
  defaultKeep: Boolean,
  white: Boolean,
});

const keep = ref(props.defaultKeep ? true : false);
const newRemark = ref();

const snackbar = useSnackbar();
const handleAddRemark = () => {
  usePostFetch('/order-item-remark', {
    body: { orderItem: { id: props.orderItemId }, remark: newRemark.value },
    onSuccess: () => {
      newRemark.value = null;
      snackbar.success('Remark Added!');
    },
  });
};

const handleKeep = () => {
  keep.value = !keep.value;
};

const reg = useRefreshState('order-item-remark');
const { data } = await useCachedGetFetch<OrderItemRemarkDTO[]>(
  () => `/order-item-remark/by-order/${props.orderId}`,
  { watch: [reg.state, () => props.orderId] }
);

const filtedRemark = computed(() =>
  (data.value ?? [])?.filter(x => x.remark?.length > 0)
);

const totalRemark = computed(
  () => (filtedRemark.value ?? [])?.length + (props.firstRemark?.remark ? 1 : 0)
);
</script>

<style lang="scss" scoped>
.c-remark {
  border-radius: $secondary-border-radius;
  background-color: $grey-color;
  padding: 12px 20px 12px;
  max-height: 480px;
  transition: all 0.3s;
  overflow-y: auto;
}
.c-total-remark {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 150%;
  min-width: 16px;
  min-height: 16px;
  margin-bottom: 3px;
  background-color: red;
  color: white;
  font-weight: bold;
}
.c-remark-keep {
  max-height: 100px;
  @media screen and (min-width: $lg) {
    max-height: 110px;
  }
  @media screen and (min-width: $xl) {
    max-height: 120px;
  }
}
.remark-white {
  background-color: white;
}
</style>
