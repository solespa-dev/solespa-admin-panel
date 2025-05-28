<template>
  <CHContainer class="d-flex flex-column py-0">
    <!-- <div class="title-3 mb-2">Summary</div> -->
    <div class="c-total-attendance gap-10 mt-3">
      <div
        class="d-flex gap-10 align-center total-attendance"
        v-for="[staff, total] in Object.entries(totalAttendance ?? {})"
        :key="staff"
      >
        <div class="text-body-2">{{ staff }}</div>
        <div
          class="d-flex justify-space-between align-end text-body-2 font-weight-semibold w-100"
        >
          <div class="d-flex gap-8">
            <div v-if="total.attended" class="text-success">{{ total.attended }}</div>
            <div v-if="total.late" class="text-warning">{{ total.late }}</div>
            <div v-if="total.absent" class="text-error">{{ total.absent }}</div>
          </div>
          <div class="">
            {{ _sumBy(Object.values(total), x => _toNumber(x)) }} d
          </div>
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script setup lang="ts">
import type { Dayjs } from 'dayjs';

const props = defineProps({ focusDate: Object as PropType<Dayjs> });

const branch = useBranchConfig();
const reg = useRefreshState('staff-attendance');
const { data: totalAttendance } = useCachedGetFetch<
  Record<string, Record<'absent' | 'attended' | 'late', number>>
>(
  () =>
    `/staff-attendance/total-attend/group-by-staff/${branch.value?.id}/${props.focusDate?.format('YYYY-MM-DD')}`,
  { watch: [reg.state, () => props.focusDate] }
);
</script>

<style lang="scss" scoped>
.c-total-attendance {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  .total-attendance {
    padding: 8px 10px;
    width: 100%;
    border-radius: $secondary-border-radius;
    background-color: $grey-color;
    .late {
      color: $warning-dark-color;
    }
    .attend {
      color: $success-dark-color;
    }
  }
}
</style>
