<template>
  <div class="c-tab-list">
    <DashboardTabItem
      @focus="handleFocus(0)"
      color="#efedee"
      title="Pending"
      v-ripple
      @click="value = 0"
      :active="value == 0"
      class="cursor-pointer"
    >
      <template #icon>
        <Icon name="material-symbols:hourglass-top-rounded" size="28"></Icon>
      </template>
      <template #number> {{ pendingTotal }} </template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(1)"
      color="#F5EBB0"
      title="In Progress"
      v-ripple
      @click="value = 1"
      :active="value == 1"
      class="cursor-pointer"
    >
      <template #icon>
        <Icon
          name="material-symbols:clock-loader-40"
          size="28"
          class="text-warning"
        />
      </template>
      <template #number> {{ inProgressTotal }} </template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(2)"
      color="#cfe9ff"
      title="Pending TU"
      v-ripple
      @click="value = 2"
      :active="value == 2"
      class="cursor-pointer"
    >
      <template #icon>
        <Icon
          name="material-symbols:fragrance-outline-rounded"
          size="28"
          class="text-info"
        ></Icon>
      </template>
      <template #number> {{ pendingTUTotal }} </template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(3)"
      color="#CFDDFF"
      title="Pending QC"
      v-ripple
      @click="value = 3"
      :active="value == 3"
      class="cursor-pointer"
    >
      <template #icon>
        <Icon
          name="material-symbols:check-circle-outline-rounded"
          size="28"
          class="text-primary"
        ></Icon>
      </template>
      <template #number> {{ pendingQCTotal }} </template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(4)"
      color="#dcedc8"
      title="Pending Collect"
      @click="value = 4"
      :active="value == 4"
      class="cursor-pointer"
    >
      <template #icon>
        <Icon
          name="icon-park-solid:delivery"
          size="28"
          class="text-success"
        ></Icon>
      </template>
      <template #number> {{ pendingCollectionTotal }} </template>
    </DashboardTabItem>
    <DashboardTabItem color="#E5C4F1" title="Order/Item" class="">
      <template #icon>
        <Icon
          name="material-symbols:edit-document-rounded"
          size="28"
          class="text-lavender"
        ></Icon>
      </template>
      <template #number>{{ orderPair?.order }}/{{ orderPair?.pair }}</template>
    </DashboardTabItem>
  </div>
</template>
<style lang="scss" scoped>
.c-tab-list {
  display: flex;
  gap: 1.2dvh;
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
  margin-top: 12px;
  height: 120px;
  @media screen and (min-width: $sm) {
    flex-direction: column;
    overflow-x: unset;
    padding: 0 15px;
    padding-right: 0;
    margin-top: 24px;
    height: unset;
  }
}
</style>
<script lang="ts" setup>
defineProps({
  pendingTotal: { type: Number, default: 0 },
  inProgressTotal: { type: Number, default: 0 },
  pendingTUTotal: { type: Number, default: 0 },
  pendingQCTotal: { type: Number, default: 0 },
  pendingCollectionTotal: { type: Number, default: 0 },
});

const value = defineModel('modelValue', { default: 0 });

const branch = useBranchConfig();
const orderReg = useRefreshState('order');
const { data: orderPair } = useCachedGetFetch(
  () => `/order/order-pair/${branch.value?.id}`,
  { watch: [orderReg.state] }
);

const handleFocus = _debounce(x => (value.value = x), 300);
</script>
