<template>
  <CHContainer class="d-flex flex-column py-0">
    <!-- <div class="title-3 mb-2">Summary</div> -->
    <div class="c-total-attendance gap-10 mt-3">
      <div
        class="d-flex flex-column total-attendance"
        v-for="[staffId, atts] in Object.entries(attendanceGrouping)"
        :key="atts[0]?.id"
      >
        <div class="subtitle-2">{{ atts[0]?.name }}</div>
        <div class="d-flex justify-space-between align-end">
          <div class="d-flex gap-8">
            <div
              v-for="(att, i) in _orderBy(atts, x => x.isLate)"
              :key="att?.id"
              :class="['subtitle-2', att.isLate ? 'late' : 'attend']"
            >
              {{ att?.total }}
            </div>
          </div>
          <div class="title-4">
            {{ _sumBy(atts, x => _toNumber(x.total)) }}
          </div>
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script setup lang="ts">
import type { Dayjs } from 'dayjs';

const props = defineProps({ focusDate: Object as PropType<Dayjs> });

const branch = useCookieState('branch');
const reg = useRefreshState('staff-attendance');
const { data: totalAttendance } = useCachedGetFetch<any[]>(
  () =>
    `/staff-attendance/total-attend/group-by-staff/${branch.value?.id}/${props.focusDate?.format('YYYY-MM-DD')}`,
  { watch: [reg.state] }
);

const attendanceGrouping = computed(() =>
  _groupBy(totalAttendance.value, x => x.id)
);
</script>

<style lang="scss" scoped>
.c-total-attendance {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  @media screen and (min-width: $sm) {
    grid-template-columns: repeat(5, 1fr);
  }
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
