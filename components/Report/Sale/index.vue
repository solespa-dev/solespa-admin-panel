<template>
  <div class="h-100" style="overflow: auto">
    <div>
      <CHContainer
        width-free
        class="d-flex flex-column gap-15 py-1 report-sale"
      >
        <CHInputDatePicker
          clearable
          v-model:start="startDate"
          v-model:end="endDate"
          hide-details
          range
          density="comfortable"
        />
      </CHContainer>
      <CHContainer width-free>
        <CHContainer width-free class="py-0">
          <v-row>
            <v-col cols="12" sm="8">
              <h3 class="font-weight-semibold mb-4">Branch</h3>
              <div>
                <ReportSaleChartBranch :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12" sm="4">
              <h3 class="font-weight-semibold mb-4">Membership</h3>
              <div>
                <ReportSaleChartMembership :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12">
              <h3 class="font-weight-semibold mb-4">Service</h3>
              <div>
                <ReportSaleChartService :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12" sm="6">
              <h3 class="font-weight-semibold mb-4">Employee</h3>
              <div>
                <ReportSaleChartEmployee :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12" sm="6">
              <h3 class="font-weight-semibold mb-4">Payment Method</h3>
              <div>
                <ReportSaleChartPaymentMethod :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12" sm="6">
              <h3 class="font-weight-semibold mb-4">New/Returning Customer</h3>
              <div>
                <ReportSaleChartCustomerType :startDate :endDate />
              </div>
            </v-col>

            <v-col cols="12" sm="6">
              <h3 class="font-weight-semibold mb-4">
                New/Returning Customer (Monthly)
              </h3>
              <div>
                <ReportSaleChartCustomerTypeMonthly :startDate :endDate />
              </div>
            </v-col>
          </v-row>
        </CHContainer>
      </CHContainer>
      <v-divider class="mt-4"></v-divider>
      <CHContainer width-free>
        <v-row align="end" :dense="mdAndDown">
          <v-col cols="12" md="3">
            <CHInputSelect
              clearable
              v-model="tableBranch"
              :useOptions="useBranchOptions"
              label="Branch"
              hide-details
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="3">
            <CHInputSelect
              clearable
              v-model="tableStaff"
              :useOptions="useStaffReportOptions"
              label="Sold By"
              hide-details
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="4">
            <CHInputSelect
              clearable
              v-model="tablePaymentMethod"
              :useOptions="usePaymentMethodOptions"
              label="Payment"
              hide-details
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="2">
            <div class="d-flex align-center justify-center w-100">
              <CHButtonConfirm
                button="Export"
                button-color="success"
                button-style="width: 100%; height: 48px"
                title="Export"
                :description="`Are you sure you want to export? (${tableOrders?.totalItems} Row(s))${
                  (tableOrders?.totalItems ?? 0) > 1000
                    ? '. Quite large, it will take a while'
                    : ''
                }`"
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
        <CHTable :ch-key="pKey" @click:row="handleView">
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
import { ReportSaleChartCustomerTypeMonthly } from '#components';
import type { OrderDTO } from '@stealzone/shared';

const stack = useStackState();

const dayjs = useDayjs();

const startDate = ref(dayjs().startOf('month').format('YYYY-MM-DD'));
const endDate = ref(dayjs().format('YYYY-MM-DD'));
const tablePaymentMethod = ref();
const tableStaff = ref();
const tableBranch = ref();

const router = useRouter();
const handleView = (x: any) => router.push(`/order/${x.id}`);
const branch = useBranchConfig();

const { mdAndDown } = useMediaQuery();

const pKey = 'order';
const { data: tableOrders, headers } = useTable<OrderDTO>(pKey, {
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
    startDate: startDate.value,
    endDate: endDate.value,
  }),
  watch: [startDate, endDate, branch],
  key: pKey,
});

const reg = useRefreshState('order');

const totalQuery = computed(() => ({
  startDate: startDate.value,
  endDate: endDate.value,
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

const { exportCSV } = useCSV();

const loading = ref(false);
const handleExport = async () => {
  loading.value = true;
  const orders = await useGetFetch<any[]>('order', {
    query: {
      limit: -1,
      filter: {
        startDate: startDate.value,
        endDate: endDate.value,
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

  const filename = `${dayjs().format('DD-MM-YYYY-hhmm')}-sales`;

  exportCSV(data, { filename });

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

.report-sale {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #fff;
}
</style>
