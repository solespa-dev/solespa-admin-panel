<template>
  <div class="d-flex flex-column h-100">
    <CHCalendarHeader :cKey>
      <template #action-bar-prepend>
        <CHInputSwitch
          label="Exclude Incomplete"
          hide-details
          v-model="excludeIncomplete"
        />
      </template>
    </CHCalendarHeader>
    <div class="c-horizontal-list flex-1">
      <div class="list-item" v-for="(staff, i) in staffOptions">
        <div class="title-3 my-2">{{ staff?.name }}</div>
        <StaffTaskPreviousList :staff :cKey :excludeIncomplete />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const dayjs = useDayjs();

const excludeIncomplete = useCookieState('excludeIncomplete', false);

const { cKey, start, end } = useCalendar('previous', {
  mobileBreakPoint: 530,
});

const { data: staffOptions } = await usePeriodValidStaffOptions({
  filter: () => ({
    startDate: dayjs(start.value).format('YYYY-MM-DD'),
    endDate: dayjs(end.value).format('YYYY-MM-DD'),
  }),
});
</script>

<style lang="scss" scoped>
.c-horizontal-list {
  display: flex;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  gap: 15px;
  padding: 0 15px;
  scroll-snap-type: x mandatory;
  .list-item {
    min-width: min(88vw, 360px);
    min-height: 100px;
    flex: 1;
    display: flex;
    flex-direction: column;
    border-right: 1px solid $grey-color;
    padding-right: 15px;
    scroll-snap-align: end;
    &:last-child {
      border-right: none;
    }
  }
  .add-list {
    height: fit-content;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding-bottom: 0;
  }
}
</style>
