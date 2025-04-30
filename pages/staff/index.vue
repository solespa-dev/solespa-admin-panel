<template>
  <CHPage
    :pKey
    hide-header
    :page-width="staffSelected && !smAndDown ? '320px' : 'unset'"
    right-page-width="100%"
  >
    <StaffDetail
      v-if="staffSelected && smAndDown"
      v-model="staffSelected"
      @delete="handleDelete"
      @back="staffSelected = undefined"
    />
    <CHCard v-if="!smAndDown || staffSelected == null" class="c-card">
      <div class="d-flex flex-column h-100 overflow-hidden">
        <CHContainer width-free>
          <div class="mb-4 d-flex justify-space-between align-center">
            <h2 class="font-weight-semibold">Staff</h2>
            <div class="d-flex gap-5 align-center">
              <div class="text-caption mr-2">
                Total: {{ data?.totalItems ?? 0 }}
              </div>
              <CHDialogButton text="Create" width="1000" icon="mdi-plus">
                <StaffForm :fixedFields="['branch']" />
              </CHDialogButton>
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
              width: _isEmpty(staffSelected) ? '100%' : 'fit-content',
            }"
          >
            <StaffList
              :items="data?.items"
              :staffSelected="staffSelected"
              @view="x => (staffSelected = x)"
            />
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
    <template #right-sub-page v-if="staffSelected && !smAndDown">
      <div class="pl-4 h-100">
        <StaffDetail
          v-model="staffSelected"
          @delete="handleDelete"
          @back="staffSelected = undefined"
        />
      </div>
    </template>
  </CHPage>
</template>
<style lang="scss" scoped>
.c-card {
  height: 100%;
  width: 100%;
  .c-list {
    height: 100%;
    overflow: auto;
  }
  .list {
    display: flex;
    flex: 1;
    overflow-y: auto;
  }
}
</style>

<script lang="ts" setup>
import type { StaffDTO } from '@stealzone/shared';

useHead({ title: 'Staff' });

const { smAndDown } = useMediaQuery();

const staffSelected = ref<StaffDTO>();

const { pKey } = usePage('staff');
const { data, refresh, search, page, limit } = useServerTable<StaffDTO>(
  pKey,
  pKey,
  { limit: 30 }
);

const handleDelete = async () => {
  await useDeleteFetch(`staff/${staffSelected.value?.id}`);
  staffSelected.value = undefined;
};
</script>
