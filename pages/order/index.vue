<template>
  <CHCard class="h-100 d-flex flex-column overflow-hidden">
    <CHContainer width-free class="pb-0">
      <div class="d-flex justify-space-between align-center">
        <h3 class="font-weight-semibold">Order</h3>
      </div>
    </CHContainer>
    <CHContainer class="flex-1 h-100 overflow-auto" width-free>
      <CHTable @click:row="handleView">
        <template #other="{ item, col }">
          <div v-if="col.value == 'customer'">
            <div class="text-body-2 font-weight-semibold">
              {{ item['name'] }}
            </div>
            <div class="text-caption">{{ item['phone'] }}</div>
          </div>
          <div v-else-if="col.value == 'status'" class="d-flex gap-5">
            <OrderChip :status="item?.status"></OrderChip>
            <CoreChip type="dangerous" small v-if="item?.refundedAt != null">
              Refunded
            </CoreChip>
          </div>
        </template>
      </CHTable>
    </CHContainer>
  </CHCard>
</template>
<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

useHead({ title: 'Order' });

const router = useRouter();
const handleView = (x: OrderDTO) => {
  router.push(`/order/${x.id}`);
};

const { smAndDown } = useMediaQuery();

const _page = useState('page-order', () => 1);

const user = useUser();
const hidePrice = computed(() => user.value?.role?.hidePrice);

const { pKey } = usePage({ key: 'order' });
const { page } = useTable(pKey, {
  columns: [
    {
      title: 'Status',
      value: 'status',
      priority: 100,
      type: TableColumnType.OTHER,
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
  hideColumns: () => [
    'phone',
    'name',
    'soldBy',
    'refundedAt',
    'refundedAmount',
    'branchId',
    'staffId',
    'paymentId',
    hidePrice.value ? 'amount' : '',
  ],
});

watch(_page, x => (page.value = x), { immediate: true, once: true });
watch(page, x => (_page.value = x));
</script>
