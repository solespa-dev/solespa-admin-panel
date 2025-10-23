<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHContainer width-free class="px-0 py-3">
      <StaffPortalTaskInnerTab v-model="tab" :tabs></StaffPortalTaskInnerTab>
    </CHContainer>

    <StaffPortalToRespondListContainer
      :items="orderItems"
      :status
      v-slot="{ item }"
    >
      <StaffPortalTaskToRespondBar :orderItem="item" :key="item.id" />
    </StaffPortalToRespondListContainer>
  </div>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const tab = ref('all');
const tabs = computed(() => [
  { title: 'All', value: 'all', amount: data?.value?.length },
  {
    title: 'In Progress',
    value: 'in-progress',
    amount: inProgress.value?.length,
  },
  {
    title: 'In Touch Up',
    value: 'in-touch-up',
    amount: inTouchUp.value?.length,
  },
  { title: 'In QC', value: 'in-qc', amount: inQC.value?.length },
]);

const reg = useRefreshState('response');
const key = '/order-item/staff-portal/to-respond';
const { data, status } = useCachedGetFetch<OrderItemDTO[]>(key, key, {
  watch: [reg.state],
});

// const seperated = computed(()=)

const inProgress = computed(() => data?.value?.filter(x => x.status === 'P '));

const inTouchUp = computed(() => data?.value?.filter(x => x.status === 'TU'));

const inQC = computed(() => data?.value?.filter(x => x.status === 'PQ'));

const orderItems = computed(() => {
  if (tab.value === 'in-progress') return inProgress.value;
  if (tab.value === 'in-touch-up') return inTouchUp.value;
  if (tab.value === 'in-qc') return inQC.value;
  return data?.value;
});
</script>

<style lang="scss" scoped></style>
