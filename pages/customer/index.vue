<template>
  <div class="d-flex h-100">
    <CustomerDetail
      v-model="customerSelected"
      v-if="customerSelected && smAndDown"
      @back="customerSelected = null"
      class="h-100"
    />
    <CHCard
      v-if="!smAndDown || customerSelected == null"
      class="c-card"
      :style="{ maxWidth: customerSelected && !smAndDown ? '320px' : 'unset' }"
    >
      <div class="d-flex flex-column h-100 overflow-hidden">
        <CHContainer width-free>
          <div class="mb-4 d-flex justify-space-between align-center">
            <div class="d-flex align-center flex-wrap" style="gap: 0px 10px">
              <h2 class="font-weight-semibold">Customer</h2>
              <div class="text-caption mr-2">
                (Total: {{ data?.totalItems ?? 0 }})
              </div>
            </div>
            <div class="d-flex gap-5 align-center">
              <CHButton @click="refresh" color="success" icon size="small">
                <Icon name="material-symbols:refresh-rounded" size="18"></Icon>
              </CHButton>
            </div>
          </div>
          <CHInputSearch v-model="search" />
        </CHContainer>
        <div class="c-list">
          <div
            class="list"
            :style="{
              width: _isEmpty(customerSelected) ? '100%' : 'fit-content',
            }"
          >
            <div v-for="(customer, i) in data?.items" class="c-bar">
              <PersonCategoryBar
                :current-name="customer?.name"
                :previos-name="data?.items[i - 1]?.name"
              />
              <PersonBar
                :person="customer"
                :active="customerSelected?.id == customer.id"
                @view="customerSelected = customer"
              >
                <template #identity-append>
                  <CoreChip v-if="customer.isMember" class="label">
                    Member
                  </CoreChip>
                </template>
                <div class="description">
                  {{ customer?.person?.fullPhone ?? '-' }}
                </div>
                <div class="description">
                  {{ customer?.person?.email ?? '-' }}
                </div>
              </PersonBar>
            </div>
          </div>
        </div>
        <CHContainer width-free class="d-flex justify-center mb-1">
          <CHPagination
            v-model="page"
            :length="data?.totalItems ? Math.ceil(data?.totalItems / limit) : 0"
          />
        </CHContainer>
      </div>
    </CHCard>

    <div v-if="customerSelected && !smAndDown" class="pl-4 h-100 w-100">
      <CustomerDetail v-model="customerSelected" />
    </div>
  </div>
  <!-- <CHPage
    :pKey
    hide-header
    :page-width="customerSelected && !smAndDown ? '320px' : 'unset'"
    right-page-width="100%"
  >
    <template #right-sub-page v-if="customerSelected && !smAndDown">
    </template>
  </CHPage> -->
</template>
<style lang="scss" scoped>
.c-card {
  height: 100%;
  width: 100%;
  .c-list {
    height: 100%;
    overflow: auto;
    .list {
      display: flex;
      flex: 1;
      flex-direction: column;
      overflow: auto;
      .c-bar {
        display: flex;
        flex-direction: column;
        width: 100%;
      }
    }
  }
}
</style>

<script lang="ts" setup>
import type { CustomerDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const customerSelected = ref<CustomerDTO | null>(null);

const { pKey } = usePage({ key: 'customer' });
const { data, refresh, search, page, limit } = useTable<CustomerDTO>(pKey, {
  limit: 30,
});
</script>
