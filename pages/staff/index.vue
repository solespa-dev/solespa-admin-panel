<template>
  <div class="d-flex h-100">
    <StaffDetail
      v-if="staffSelected && smAndDown"
      v-model="staffSelected"
      @delete="handleDelete"
      @back="staffSelected = undefined"
    />
    <CHCard
      v-if="!smAndDown || staffSelected == null"
      class="c-card"
      :style="{ maxWidth: staffSelected && !smAndDown ? '360px' : 'unset' }"
    >
      <div class="d-flex flex-column h-100 overflow-hidden">
        <CHContainer width-free>
          <div class="mb-4 d-flex justify-space-between align-center">
            <div class="d-flex align-center flex-wrap" style="gap: 0px 10px">
              <h2 class="font-weight-semibold">Staff</h2>
              <div class="text-caption mr-2">
                (Total: {{ data?.totalItems ?? 0 }})
              </div>
            </div>
            <div class="d-flex gap-5 align-center">
              <CHDialog button="Create" width="1000" button-icon="mdi-plus">
                <StaffForm :fixedFields="['branch']" />
              </CHDialog>
              <!-- <CHButton @click="refresh" color="success" icon size="small">
                <Icon name="material-symbols:refresh-rounded" size="18"></Icon>
              </CHButton> -->
              <v-menu :close-on-content-click="false" offset="5px">
                <template v-slot:activator="{ props }">
                  <CHButton v-bind="props" color="grey" icon size="small">
                    <Icon
                      name="material-symbols:settings-rounded"
                      size="18"
                    ></Icon>
                  </CHButton>
                </template>
                <div
                  class="bg-white overflow-hidden"
                  style="border-radius: 16px"
                >
                  <div
                    class="d-flex gap-10 align-center pl-4 pr-5 py-2 cursor-pointer"
                    @click="showArchived = !showArchived"
                    v-ripple
                  >
                    <v-checkbox-btn v-model="showArchived"></v-checkbox-btn>
                    Show Archived
                  </div>
                </div>
              </v-menu>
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

    <div class="pl-4 h-100 w-100" v-if="staffSelected && !smAndDown">
      <StaffDetail
        v-model="staffSelected"
        @delete="handleDelete"
        @back="staffSelected = undefined"
      />
    </div>
  </div>
  <!-- <CHPage
    :pKey
    hide-header
    :page-width="staffSelected && !smAndDown ? '320px' : 'unset'"
    right-page-width="100%"
  >
    <template #right-sub-page v-if="staffSelected && !smAndDown"> </template>
  </CHPage> -->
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
const { pKey } = usePage({ key: 'staff' });

const staffSelected = ref<StaffDTO>();
const showArchived = useCookieState('staff-show-archived', false);

const { data, search, page, limit } = useTable<StaffDTO>(pKey, {
  limit: 30,
  filter: () => ({ showArchived: showArchived.value }),
});

const handleDelete = async () => {
  await useDeleteFetch(`staff/${staffSelected.value?.id}`);
  staffSelected.value = undefined;
};
</script>
