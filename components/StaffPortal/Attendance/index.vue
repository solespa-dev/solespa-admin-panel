<template>
  <StaffPortalPageBody class="c-attendance">
    <CHContainer class="c-today-attendance">
      <div>
        <div class="title-2">Attendances</div>
        <div class="body-1">Today: {{ $dayjs().format('DD.MM.YYYY') }}</div>
      </div>
      <CoreChip v-if="todayAttended" type="success">Attend</CoreChip>
      <CoreChip v-else type="error">Absent</CoreChip>
    </CHContainer>
    <CHContainer class="c-history py-0">
      <div class="history" v-for="attendance in props.staffAttendance">
        <div>
          <div class="body-1">
            {{ $dayjs(attendance?.attendedAt).format('DD.MM.YYYY') }}
          </div>
          <div class="body-1">
            Attended At: {{ $dayjs(attendance?.attendedAt).format('hh:mm a') }}
          </div>
        </div>
        <div
          :class="[
            'body-1',
            {
              'attend-text': attendance?.attendedAt,
              'late-text': attendance?.isLate,
            },
          ]"
        >
          {{ attendance?.isLate ? 'Late' : 'Attended' }}
        </div>
      </div>
    </CHContainer>
  </StaffPortalPageBody>
</template>
<style lang="scss" scoped>
.c-attendance {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: 280px;
  .c-today-attendance {
    padding-top: 20px;
    padding-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid $grey-color;
  }
  .c-history {
    display: flex;
    flex-direction: column;
    overflow: auto;
    .history {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 12px;
      padding-bottom: 12px;
    }
    .attend-text {
      color: $success-dark-color;
    }
    .late-text {
      color: $warning-dark-color;
    }
  }
}
</style>
<script setup lang="ts">
import type { StaffAttendanceDTO } from '@stealzone/shared';

const props = defineProps({
  staffAttendance: {
    type: Array as PropType<StaffAttendanceDTO[]>,
    default: [],
  },
});
const dayjs = useDayjs();
const todayAttended = computed(() =>
  !_isEmpty(props.staffAttendance)
    ? dayjs(props.staffAttendance[0]?.attendedAt).format('DD.MM.YYYY') ==
      dayjs().format('DD.MM.YYYY')
    : false
);
</script>
