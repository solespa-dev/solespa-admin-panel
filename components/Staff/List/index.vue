<template>
  <div class="d-flex flex-column flex-1 w-100" style="position: relative">
    <div v-for="(staff, i) in groupedItems.admin">
      <StaffListCategoryBar
        :current-name="staff?.role?.name"
        :previos-name="groupedItems.admin[i - 1]?.role?.name"
      />
      <PersonBar
        :person="staff"
        :active="props.staffSelected?.id == staff?.id"
        @view="$emit('view', staff)"
      >
        <template #identity-append>
          <CoreChip v-if="staff?.role?.name">{{ staff?.role?.name }} </CoreChip>
        </template>
        <div class="description">{{ staff?.person?.fullPhone ?? '-' }}</div>
        <div class="description">{{ staff?.person?.email ?? '-' }}</div>
      </PersonBar>
    </div>
    <div v-for="(branch, i) in groupedItems.staff">
      <div class="category-header branch-header">
        {{ branch[0][0]?.branch?.name }}
      </div>
      <div v-for="(role, i) in branch">
        <div class="category-header">{{ role[0]?.role?.name }}</div>
        <div v-for="(staff, i) in role">
          <PersonBar
            :person="staff"
            :active="props.staffSelected?.id == staff?.id"
            @view="$emit('view', staff)"
            :person-inactive="!staff?.active"
          >
            <div class="description">{{ staff?.person?.fullPhone ?? '-' }}</div>
            <div class="description">{{ staff?.person?.email ?? '-' }}</div>
          </PersonBar>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.branch-header {
  background-color: $primary-color !important;
  color: white !important;
  position: sticky;
}
.category-header {
  width: 100%;
  background-color: $grey-color;
  padding: 4px 25px;
  @extend .title-3;
  text-transform: uppercase;
  top: 0;
}
</style>

<script setup lang="ts">
import type { StaffDTO } from '@stealzone/shared';

const props = defineProps({
  items: Array as PropType<StaffDTO[]>,
  staffSelected: Object as PropType<StaffDTO>,
});

const groupedItems = computed(() => {
  const [admin, staff] = _partition(
    props.items,
    x => x?.role?.canAccessAdminPortal
  );

  const groupedStaff = Object.values(_groupBy(staff, x => x?.branch?.id)).map(
    x => Object.values(_groupBy(x, y => y?.role?.id))
  );

  return { admin: _orderBy(admin, x => x?.role?.id), staff: groupedStaff };
});
</script>
