<template>
  <CHPage :pKey hide-header>
    <CHCard class="h-100 d-flex flex-column overflow-hidden">
      <CHContainer width-free class="pb-0">
        <div class="d-flex justify-space-between align-center">
          <h3 class="font-weight-semibold">Order</h3>
        </div>
      </CHContainer>
      <CHContainer class="flex-1 h-100 overflow-auto" width-free>
        <CHTable
          v-model:limit="limit"
          v-model:page="page"
          v-model:sort-by="sortBy"
          v-model:search="search"
          :items="data?.items"
          :totalItems="data?.totalItems"
          :headers
          @click:row="handleView"
        >
          <template #[TableColumnType.TABLE_CHIP]="{ item }">
            <OrderChip :status="item"></OrderChip>
          </template>
          <template #other="{ item, col }">
            <div v-if="col.value == 'customer'">
              <div class="text-body-2 font-weight-semibold">
                {{ item['name'] }}
              </div>
              <div class="text-caption">{{ item['phone'] }}</div>
            </div>
          </template>
        </CHTable>
      </CHContainer>
    </CHCard>
  </CHPage>
</template>
<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

useHead({ title: 'Order' });

const router = useRouter();
const handleView = (x: OrderDTO) => {
  router.push(`/order/${x.id}`);
};
const branch = useCookieState('branch');

const { smAndDown } = useMediaQuery();

const _page = useState('page-order', () => 1);

const { pKey } = usePage('order');
const { data, refresh, search, page, limit, sortBy, headers } = useServerTable(
  pKey,
  pKey,
  {
    columns: [
      {
        title: 'Status',
        value: 'status',
        transform: orderStatusTransform,
        priority: 100,
        type: TableColumnType.TABLE_CHIP,
      },
      {
        title: 'No',
        value: 'no',
        priority: 90,
        type: TableColumnType.STRONG_VALUE,
      },
      {
        title: 'Order Date',
        value: 'createdAt',
        priority: 80,
        type: TableColumnType.DATETIME,
        minWidth: '150px',
      },
      { title: 'QTY', value: 'quantity', priority: 70, maxWidth: '60px' },
      {
        title: 'Customer',
        value: 'customer',
        sortByName: 'name',
        priority: 60,
        type: TableColumnType.OTHER,
        minWidth: '200px',
      },
      {
        title: 'Amount',
        value: 'amount',
        priority: 50,
        type: TableColumnType.PRICE,
      },
      { title: 'Payment Method', value: 'paymentMethod', priority: 40 },
    ],
    hideColumns: ['phone', 'name', 'soldBy'],
  }
);

watch(_page, x => (page.value = x), { immediate: true, once: true });
watch(page, x => (_page.value = x));
</script>
