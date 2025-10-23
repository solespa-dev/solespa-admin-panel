<template>
  <PersonDetailLayout>
    <template #top>
      <CHContainer>
        <v-row class="c-top" :dense="smAndDown">
          <v-col cols="12">
            <div class="d-flex justify-space-between">
              <div class="c-identity">
                <div class="d-flex gap-10 align-center">
                  <v-btn
                    flat
                    size="28"
                    icon
                    @click="$emit('back')"
                    v-if="smAndDown"
                    variant="text"
                  >
                    <v-icon size="24">mdi-chevron-left</v-icon>
                  </v-btn>
                  <div class="name">{{ data?.name }}</div>
                </div>
                <CoreChip v-if="data?.isMember">Member</CoreChip>
              </div>
              <CHDialog button="Edit" width="800">
                <CustomerForm :item="data" allowDelete hideMembership />
              </CHDialog>
            </div>
          </v-col>

          <v-col cols="6" lg="2">
            <PersonInfo label="Gender">
              {{ data?.person?.gender ?? '-' }}
            </PersonInfo>
          </v-col>
          <v-col cols="6" lg="3">
            <PersonInfo label="Date of Birth">
              {{
                data?.person?.dob
                  ? $dayjs(data?.person?.dob).format('DD.MM.YYYY')
                  : '-'
              }}
            </PersonInfo>
          </v-col>
          <v-col cols="6" lg="2">
            <PersonInfo label="Phone">
              <div class="text-no-wrap">
                {{ data?.person?.fullPhone ?? '-' }}
              </div>
            </PersonInfo>
          </v-col>
          <v-col cols="6" lg="5">
            <PersonInfo label="Email">
              {{ data?.person?.email ?? '-' }}
            </PersonInfo>
          </v-col>
          <v-col cols="12">
            <PersonInfo label="Address">
              {{
                _isEmpty(data?.person?.address?.shortAddress)
                  ? '-'
                  : data?.person?.address?.shortAddress
              }}
            </PersonInfo>
          </v-col>
        </v-row>
      </CHContainer>
    </template>
    <CHContainer class="c-body-header py-0">
      <div class="title">All Order</div>
      <div class="total">
        Total Spending: <b>RM {{ totalSpent }}</b>
      </div>
    </CHContainer>
    <CHContainer class="c-body pt-0">
      <div
        class="c-order-bar"
        v-for="o in data?.order"
        v-ripple
        @click="$router.push(`/order/${o?.id}`)"
      >
        <div class="d-flex justify-space-between w-100">
          <div>
            <div class="c-identity">
              <div class="title-2">#{{ o.no }}</div>
            </div>
            <div class="body-1">{{ o?.orderItem?.length ?? 0 }} items</div>
          </div>
          <!-- <CoreChip :type="getOrderStatus(o.statusText)?.type">
            {{ o?.statusText }}
          </CoreChip> -->
        </div>

        <div class="d-flex justify-space-between align-end w-100">
          <div class="body-1">{{ $dayjs(o.createdAt).format('DD.MM.YY') }}</div>
          <div class="title-2" v-if="!hidePrice">RM {{ o.payment?.total }}</div>
        </div>
      </div>
    </CHContainer>
  </PersonDetailLayout>
</template>

<script setup lang="ts">
import type { CustomerDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const value = defineModel<CustomerDTO>();

const user = useUser();
const hidePrice = computed(() => user.value?.role?.hidePrice);

const reg = useRefreshState('customer');
const { data, refresh } = useCachedGetFetch<CustomerDTO>(
  () => `/customer/one/${value.value?.id}`,
  { watch: [reg.state, () => value.value?.id] }
);

const totalSpent = computed(() =>
  _sumBy(data.value?.order, x => _toNumber(x?.payment?.total ?? 0))
);
</script>

<style lang="scss" scoped>
.c-top {
  .c-identity {
    display: flex;
    align-items: center;
    gap: 16px;
    .name {
      @extend .title-2;
    }
  }
}
.c-body-header {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
  .title {
  }
  .total {
  }
  b {
  }
}
.c-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: auto;
  padding-bottom: 24px;
  .c-order-bar {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    background-color: $grey-color;
    border-radius: 16px;
    padding: 12px 20px;
    min-height: 120px;
    cursor: pointer;
    .prepend {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }
  }
}
</style>
