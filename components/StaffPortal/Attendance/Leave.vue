<template>
  <StaffPortalPageBody class="c-attendance-leave">
    <CHContainer class="c-today-attendance">
      <div class="d-flex align-center justify-space-between w-100">
        <div class="text-body-1 font-weight-semibold">
          Available Annual Leave
        </div>
        <div class="subtitle-2 mr-2">
          {{ (leaveLimit ?? 0) - (totalLeave ?? 0) ?? '-' }} /
          {{ leaveLimit ?? '-' }}
        </div>
      </div>
    </CHContainer>
    <CHContainer class="c-leave-application">
      <h3 class="font-weight-semibold">Your Application</h3>

      <CHDialog
        v-for="app in props.staffLeave"
        :disabled="!!app?.approvedAt || !!app?.rejectedAt"
      >
        <template #activator="{ props: activator }">
          <div class="leave-application" v-bind="activator">
            <div>
              <div class="text-body-2 mb-1 font-weight-semibold">
                {{ app.type }}
              </div>
              <div class="body-1" style="text-transform: uppercase">
                {{ $dayjs(app.date).format('DD.MM.YYYY (ddd)') }}
              </div>
              <div class="body-1 mt-1" v-if="app.switchFrom">
                <b class="mr-1">From:</b>
                <span style="text-transform: uppercase">
                  {{ $dayjs(app.switchFrom).format('DD.MM.YYYY (ddd)') }}
                </span>
              </div>
            </div>
            <CoreChip v-if="app?.approvedAt" type="success">Approved</CoreChip>
            <CoreChip v-else-if="app?.rejectedAt" type="error">
              Rejected
            </CoreChip>
            <CoreChip v-else type="pending">Pending</CoreChip>
          </div>
        </template>
        <StaffPortalAttendanceApplyLeaveForm
          :dateDisabledSelect="dateDisabledSelect"
          :item="{
            ...app,
            switchFrom: app?.switchFrom
              ? $dayjs(app?.switchFrom).format('DD-MM-YYYY')
              : undefined,
          }"
        />
      </CHDialog>
    </CHContainer>
    <CHContainer class="c-action mt-3 pt-0">
      <CHDialogButton style="width: 100%" text="Apply Leave">
        <StaffPortalAttendanceApplyLeaveForm
          :dateDisabledSelect="dateDisabledSelect"
          :item="{ type: 'Annual Leave' }"
        />
      </CHDialogButton>
    </CHContainer>
  </StaffPortalPageBody>
</template>

<script setup lang="ts">
import type { StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({
  availableLeave: Object,
  staffLeave: Array as PropType<StaffLeaveDTO[]>,
});

const totalLeave = computed(() => props.availableLeave?.totalLeave);
const leaveLimit = computed(() => props.availableLeave?.leaveLimit);

const dayjs = useDayjs();
const dateDisabledSelect = computed(() =>
  props.staffLeave
    ?.filter(x => x?.rejectedAt == null)
    ?.map(x => dayjs(x?.date).format('DD-MM-YYYY'))
);
</script>

<style lang="scss" scoped>
.c-attendance-leave {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 15px;

  .c-today-attendance {
    padding-top: 15px;
    padding-bottom: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid $grey-color;
  }
  .c-leave-application {
    display: flex;
    flex-direction: column;
    overflow: auto;
    height: 100%;
    padding-top: 15px;
    .leave-application {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 12px;
      padding-bottom: 12px;
    }
  }
  .c-action {
    padding-bottom: 20px;
  }
}
</style>
