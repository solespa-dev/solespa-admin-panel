<template>
  <td
    :class="[
      'text-caption px-2',
      {
        offday:
          ['EO', 'BO'].includes(type) ||
          ['BO', 'EO'].includes(attendance?.dayType),
        holiday: ['H'].includes(type) || ['OL'].includes(attendance?.dayType),
        absent: type == 'AB',
        leave: type == 'L',
      },
    ]"
  >
    <div v-if="type == 'N'">-</div>
    <div v-else-if="type == 'PS'">
      <div
        class="d-flex gap-5 py-2"
        v-if="
          showSelfie &&
          (attendance.checkInImageKey || attendance?.checkOutImageKey)
        "
      >
        <div
          style="height: 50px; width: 50px"
          class="rounded-lg overflow-hidden"
          v-if="attendance.checkInImageKey"
        >
          <CHObject
            hide-action
            :object-key="attendance.checkInImageKey"
          ></CHObject>
        </div>
        <div
          style="height: 50px; width: 50px"
          class="rounded-lg overflow-hidden"
          v-if="attendance.checkOutImageKey"
        >
          <CHObject
            hide-action
            :object-key="attendance.checkOutImageKey"
          ></CHObject>
        </div>
      </div>
      <div v-if="!showHour" class="d-flex gap-5 text-black">
        <div
          v-if="attendance?.checkInTime"
          :class="{ 'text-error font-weight-semibold': attendance.late > 0 }"
        >
          {{
            attendance?.checkInTime
              ? attendance?.checkInTime?.substring(0, 5)
              : ''
          }}
        </div>
        -
        <div
          v-if="attendance?.checkOutTime"
          :class="{ 'text-success font-weight-semibold': attendance.ot > 0 }"
        >
          {{
            attendance?.checkOutTime
              ? attendance?.checkOutTime?.substring(0, 5)
              : ''
          }}
        </div>
      </div>
      <div v-else-if="attendance?.checkOutTime" class="text-black d-flex gap-5">
        <div class="flex-1 d-flex justify-center">
          {{
            (
              $dayjs(`2025-01-01 ${attendance?.checkOutTime}`).diff(
                $dayjs(`2025-01-01 ${attendance?.checkInTime}`),
                'minute'
              ) / 60
            ).toFixed(1)
          }}
        </div>
        <div
          class="flex-1 d-flex justify-center bg-error rounded"
          :style="{ opacity: attendance?.late > 0 ? 1 : 0 }"
        >
          {{
            (attendance?.late / 60 < 0 ? 0 : attendance?.late / 60).toFixed(1)
          }}
        </div>
        <div
          class="flex-1 d-flex justify-center bg-success rounded"
          :style="{ opacity: attendance?.ot > 0 ? 1 : 0 }"
        >
          {{ (attendance?.ot / 60).toFixed(1) }}
        </div>
      </div>
    </div>
    <div v-else-if="type == 'AB'">Absent</div>
    <div v-else-if="type == 'EO'">Offday</div>
    <div v-else-if="type == 'BO'">Branch Offday</div>
    <div v-else-if="type == 'H'" class="text-truncate">
      {{ props.holidayLib[props.date]?.name }}
    </div>
    <v-tooltip v-else-if="type == 'L'">
      <template #activator="{ props: activator }">
        <div class="text-truncate" v-bind="activator">
          {{ props.leavesApplied[props.date]?.type }}
        </div>
      </template>
      <div>
        <div class="text-caption">
          {{ props.leavesApplied[props.date]?.type }}
        </div>
        <div class="text-body-2">
          {{ props.leavesApplied[props.date]?.reason }}
        </div>
        <div class="text-caption">
          Reviewed By:
          {{ props.leavesApplied[props.date]?.reviewedByName }}
        </div>
      </div>
    </v-tooltip>
    <div v-else-if="type == 'I'"></div>
    <v-tooltip v-else>
      <template #activator="{ props: activator }">
        <div class="text-truncate" v-bind="activator">
          {{ type }}
        </div>
      </template>
      <div>
        <div class="text-caption">
          {{ type }}
        </div>
        <div class="text-body-2">
          <!-- {{ attendance?.attendanceDetail?.reason }} for leave -->
        </div>
      </div>
    </v-tooltip>
  </td>
</template>

<script lang="ts" setup>
const props = defineProps({
  date: { type: String, required: true },
  employeeOffdays: { type: Array as PropType<number[] | null>, default: [] },
  attendances: { type: Object as PropType<AttendanceResponse[]>, default: [] },
  leavesApplied: {
    type: Object as PropType<
      Record<string, { type: string; reason: string; reviewedByName: string }>
    >,
    default: {},
  },
  totalEmployee: { type: Number, required: true },
  index: { type: Number, required: true },
});

const dayjs = useDayjs();

const showSelfie = useCookieState('show-selfie');
const showHour = useCookieState('show-hour');

const { getType, getAttendance } = useAttendance();

const attendance = computed(() =>
  getAttendance({ attendances: props.attendances })
);

const type = computed(() =>
  getType({
    date: props.date,
    attendances: props.attendances,
    branchOffdays: props.branchOffdays,
    employeeOffdays: props.employeeOffdays,
    holidayLib: props.holidayLib,
    leavesApplied: props.leavesApplied,
  })
);
</script>

<style lang="scss" scoped>
.c-grid {
  min-height: 30px;
  > div {
    min-width: 110px;
  }
}

.sunday {
  border-bottom: 1px solid rgba($color: #000000, $alpha: 0.2);
}

.offday {
  background-color: #eeeeee;
  color: #c0c0c0;
}

.leave,
.holiday {
  background: $warning-color;
  color: $warning-dark-color;
}

.absent {
  background-color: $error-color;
  color: $error-dark-color;
}

.branchoff {
}

td {
  min-width: 110px;
  max-width: 110px;
  height: 30px;
}

.unset-width {
  min-width: unset;
  max-width: unset;
}
</style>
