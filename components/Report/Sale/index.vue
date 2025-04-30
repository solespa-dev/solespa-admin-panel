<template>
  <div class="h-100" style="overflow: auto">
    <div>
      <CHContainer width-free class="d-flex flex-column gap-15 pb-0">
        <div class="c-category">
          <div
            :class="['category', { 'category-active': selCat == 'branch' }]"
            @click="handleToggle('branch')"
          >
            Branch
          </div>
          <div
            :class="['category', { 'category-active': selCat == 'employee' }]"
            @click="handleToggle('employee')"
          >
            Employee
          </div>
          <div
            :class="['category', { 'category-active': selCat == 'service' }]"
            @click="handleToggle('service')"
          >
            Service
          </div>
          <div
            :class="['category', { 'category-active': selCat == 'membership' }]"
            @click="handleToggle('membership')"
          >
            Membership
          </div>
          <div
            :class="[
              'category',
              { 'category-active': selCat == 'paymentMethod' },
            ]"
            @click="handleToggle('paymentMethod')"
          >
            Payment Method
          </div>
        </div>

        <CHInputDatePicker
          clearable
          v-model:start="startDate"
          v-model:end="endDate"
          hide-details
          :max="endDate"
          range
        />
      </CHContainer>
      <CHContainer width-free>
        <Chart
          :data
          :options
          :style="{ height: `${_max([400, numberOfLabel * 15])}px` }"
        />
      </CHContainer>
      <v-divider class="mt-8"></v-divider>
      <CHContainer width-free>
        <v-row align="end" :dense="smAndDown">
          <v-col cols="12" sm="6">
            <CHInputSelect
              clearable
              v-model="tableBranch"
              :useOptions="useBranchOptions"
              label="Branch"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="6">
            <CHInputDatePicker
              clearable
              v-model:start="tableStartDate"
              v-model:end="tableEndDate"
              hide-details
              :max="tableEndDate"
              range
            />
          </v-col>
          <v-col cols="6" sm="5">
            <CHInputSelect
              clearable
              v-model="tableStaff"
              :useOptions="useStaffReportOptions"
              label="Sold By"
              hide-details
            />
          </v-col>
          <v-col cols="6" sm="5">
            <CHInputSelect
              clearable
              v-model="tablePaymentMethod"
              :useOptions="usePaymentMethodOptions"
              label="Payment Method"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="2">
            <div
              :class="[
                'd-flex align-center justify-center pb-1 w-100 my-1',
                { 'my-2': smAndDown },
              ]"
            >
              <CHButtonConfirm
                text="Export"
                title="Export"
                color="success"
                :description="`Are you sure you want to export? (${tableOrders?.totalItems} Row(s))${
                  (tableOrders?.totalItems ?? 0) > 1000
                    ? '. Quite large, it will take a while'
                    : ''
                }`"
                style="width: 100%"
                @confirm="handleExport"
                :loading
              >
              </CHButtonConfirm>
            </div>
          </v-col>
        </v-row>
      </CHContainer>
      <CHContainer width-free class="py-0">
        <div class="c-total">
          <div class="d-flex gap-5 align-center">
            <div class="subtitle-1">Refund Total : RM</div>
            <div class="title-2">
              {{ _toNumber(total?.totalRefund).toFixed(2) }}
            </div>
          </div>

          <div class="d-flex gap-5 align-center">
            <div class="subtitle-1">Grand Total : RM</div>
            <div class="title-2">
              {{ _toNumber(total?.totalAmount).toFixed(2) }}
            </div>
          </div>

          <div class="d-flex gap-5 align-center">
            <div class="subtitle-1">Total Item :</div>
            <div class="title-2">{{ _toNumber(total?.totalQuantity) }}</div>
          </div>

          <div class="d-flex gap-5 align-center">
            <div class="subtitle-1">Average : RM</div>
            <div class="title-2">
              {{
                _toNumber(total?.totalAmount) == 0 &&
                _toNumber(total?.totalQuantity) == 0
                  ? 0
                  : (
                      _toNumber(total?.totalAmount) /
                      _toNumber(total?.totalQuantity)
                    ).toFixed(2)
              }}
              <span class="body-2"> / Item</span>
            </div>
          </div>
        </div>
      </CHContainer>

      <CHContainer width-free class="mb-4">
        <CHTable
          v-model:limit="limit"
          v-model:page="page"
          v-model:sort-by="sortBy"
          v-model:search="search"
          :items="tableOrders?.items"
          :totalItems="tableOrders?.totalItems"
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { Chart } from 'vue-chartjs';
import exportFromJSON from 'export-from-json';
import type { OrderDTO } from '@stealzone/shared';

const stack = useStackState();

const dayjs = useDayjs();

const startDate = ref(dayjs().startOf('month').format('YYYY-MM-DD'));
const endDate = ref(dayjs().format('YYYY-MM-DD'));
const tableStartDate = ref(dayjs().startOf('month').format('YYYY-MM-DD'));
const tableEndDate = ref(dayjs().format('YYYY-MM-DD'));
const tablePaymentMethod = ref();
const tableStaff = ref();
const tableBranch = ref();

const router = useRouter();
const handleView = (x: any) => router.push(`/order/${x.id}`);
const branch = useBranchConfig();

const { smAndDown } = useMediaQuery();

const { pKey } = usePage('order');
const {
  data: tableOrders,
  refresh,
  search,
  page,
  limit,
  sortBy,
  headers,
} = useServerTable<OrderDTO>(pKey, pKey, {
  columns: [
    {
      title: 'Order Date',
      value: 'createdAt',
      priority: 100,
      type: TableColumnType.DATETIME,
      minWidth: '150px',
    },
    {
      title: 'No',
      value: 'no',
      priority: 90,
      type: TableColumnType.STRONG_VALUE,
    },
    { title: 'Quantity', value: 'quantity', priority: 80 },
    { title: 'Sold By', value: 'soldBy', priority: 70 },
    { title: 'Payment Method', value: 'paymentMethod', priority: 60 },
    {
      title: 'Amount',
      value: 'amount',
      priority: 50,
      type: TableColumnType.PRICE,
    },
  ],
  hideColumns: ['phone', 'name', 'status', 'customer'],
  filter: () => ({
    branch: tableBranch.value?.id,
    staff: tableStaff.value?.id,
    paymentMethod: tablePaymentMethod.value?.id,
    startDate: tableStartDate.value,
    endDate: tableEndDate.value,
  }),
  watch: [tableStartDate, tableEndDate, branch],
});

const query = () => ({ startDate: startDate.value, endDate: endDate.value });

const reg = useRefreshState('order');
const { data: branchSale } = useCachedGetFetch<any[]>('payment/sale/branch', {
  query: query,
  watch: [startDate, endDate, reg.state],
});

const { data: employeeSale } = useCachedGetFetch<any[]>(
  'payment/sale/employee',
  { query: query, watch: [startDate, endDate, reg.state] }
);

const { data: serviceSale } = useCachedGetFetch<any[]>(
  'order-item/sale/service',
  { query: query, watch: [startDate, endDate, reg.state] }
);

const { data: membershipSale } = useCachedGetFetch<any[]>(
  'payment/sale/membership',
  { query: query, watch: [startDate, endDate, reg.state] }
);

const { data: paymentMethodSale } = useCachedGetFetch<any[]>(
  'payment/sale/payment-method',
  { query: query, watch: [startDate, endDate, reg.state] }
);

const selCat = ref<string | null>('branch');
const numberOfLabel = computed(() => {
  if (selCat.value == 'branch') return branchSale.value?.length;
  else if (selCat.value == 'employee') return employeeSale.value?.length;
  else if (selCat.value == 'service') return serviceSale.value?.length;
  else if (selCat.value == 'membership') return membershipSale.value?.length;
  else if (selCat.value == 'paymentMethod')
    return paymentMethodSale.value?.length;
});

const data = computed(() => {
  let datasets: {
    type: string;
    label: string;
    data: any[];
    backgroundColor: string;
  }[] = [];
  let labels = [];
  const toDataset = (sale: any[]) => [
    {
      type: 'bar',
      label: 'Bar Dataset',
      data: sale.map(x => x.value),
      backgroundColor: 'rgb(27, 68, 173)',
    },
  ];

  if (selCat.value == 'branch') {
    const dates = _uniq(
      _flatten(
        (branchSale.value ?? [])?.map(x =>
          Object.values(x.value).map(y => y.date)
        )
      )
    );
    const toData = (x: { date: string; total: number }[]) => {
      const xDic = Object.fromEntries(x.map(y => [y.date, y.total]));
      return dates.map(y => _get(xDic, y as string) ?? 0);
    };
    labels = dates;
    const lengthOfSale = (branchSale.value ?? [])?.length;
    datasets = (branchSale.value ?? [])?.map((x, i) => ({
      type: 'line',
      label: 'Total Done',
      data: toData(x?.value),
      borderColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
      backgroundColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
    }));
  } else if (selCat.value == 'employee') {
    labels = (employeeSale.value ?? [])?.map(x => x.label);
    datasets = toDataset(employeeSale.value ?? []);
  } else if (selCat.value == 'service') {
    labels = (serviceSale.value ?? [])?.map(x => x.label);
    datasets = toDataset(serviceSale.value ?? []);
  } else if (selCat.value == 'membership') {
    labels = (membershipSale.value ?? [])?.map(x => x.label);
    datasets = toDataset(membershipSale.value ?? []);
  } else if (selCat.value == 'paymentMethod') {
    labels = (paymentMethodSale.value ?? [])?.map(x => x.label);
    datasets = toDataset(paymentMethodSale.value ?? []);
  }
  return { datasets, labels };
});

const options = computed(() => {
  const isBranch = selCat.value == 'branch';
  return {
    indexAxis: isBranch ? 'x' : 'y',
    scales: {
      y: { ticks: { autoSkip: false }, beginAtZero: true },
      ...(isBranch
        ? {}
        : { x: { ticks: { callback: (value: any) => `RM ${value}` } } }),
    },
    maintainAspectRatio: false,
    plugins: { datalabels: { display: false } },
  };
});

const totalQuery = computed(() => ({
  startDate: tableStartDate.value,
  endDate: tableEndDate.value,
  paymentMethod: tablePaymentMethod.value,
  staff: tableStaff.value,
  branch: tableBranch.value,
}));

const { data: total } = useCachedGetFetch<{
  totalRefund: number;
  totalAmount: number;
  totalQuantity: number;
}>('order/report/total', {
  query: () => totalQuery.value,
  watch: [reg.state, totalQuery],
});

const loading = ref(false);
const handleToggle = (cat: string) => (selCat.value = cat);
const handleExport = async () => {
  loading.value = true;
  const orders = await useGetFetch<any[]>('order', {
    query: {
      limit: -1,
      filter: {
        startDate: tableStartDate.value,
        endDate: tableEndDate.value,
        paymentMethod: tablePaymentMethod.value,
        staff: tableStaff.value,
        branch: tableBranch.value,
      },
    },
  });

  const data = (orders ?? [])?.map(x =>
    Object.fromEntries(
      headers.value.map(y => {
        const arr = [y.title];
        if (y.title == 'Date') arr.push(dayjs(x[y.value]).format('DD-MM-YYYY'));
        arr.push(x[y.value]);

        return arr;
      })
    )
  );

  const fileName = `${dayjs().format('DD-MM-YYYY-hhmm')}-sales`;
  const exportType = exportFromJSON.types.csv;

  exportFromJSON({ data, fileName, exportType });

  loading.value = false;
  stack.pop();
};
</script>

<style lang="scss" scoped>
.c-category {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 15px;
  .category {
    @extend .title-3;
    background-color: $primary-light-color;
    padding: 12px 24px;
    color: $primary-color;
    border-radius: 150px;
    display: flex;
    justify-content: center;
    white-space: nowrap;
    cursor: pointer;
    width: 100%;
    @media screen and (min-width: 410px) {
      flex: 1;
    }
  }
  .category-active {
    color: white;
    background-color: $primary-color;
  }
}
.c-total {
  display: flex;
  justify-content: space-evenly;
  padding: 18px 24px;
  background-color: $primary-color;
  color: white;
  border-radius: $secondary-border-radius;
  flex-wrap: wrap;
  gap: 5px 15px;
}
</style>
