<template>
  <div class="overflow-auto pr-4">
    <table style="border-collapse: collapse">
      <thead>
        <tr style="position: sticky; top: 0; z-index: 2" class="bg-white">
          <td class="unset-width"></td>
          <td
            v-for="s in staff"
            class="text-body-2 px-2 pb-1"
            style="vertical-align: bottom"
          >
            <div
              v-if="summaryAttendance![s.name!.toLowerCase()]"
              class="d-flex gap-15 text-caption text-grey"
            >
              <div>
                {{
                  _toNumber(
                    summaryAttendance![s.name!.toLowerCase()]['attended'] ?? 0
                  ) +
                  _toNumber(
                    summaryAttendance![s.name!.toLowerCase()]['late'] ?? 0
                  )
                }}
                /
                {{
                  _toNumber(
                    summaryAttendance![s.name!.toLowerCase()]['attended'] ?? 0
                  ) +
                  _toNumber(
                    summaryAttendance![s.name!.toLowerCase()]['absent'] ?? 0
                  ) +
                  _toNumber(
                    summaryAttendance![s.name!.toLowerCase()]['late'] ?? 0
                  )
                }}
              </div>
              <div>
                L : {{ summaryAttendance![s.name!.toLowerCase()]['late'] ?? 0 }}
              </div>
            </div>
            <div class="font-weight-semibold text-truncate">{{ s.name }}</div>
          </td>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="d in dates"
          :class="['c-grid', { sunday: dayjs(d).day() == 0 }]"
        >
          <v-menu scrim :close-on-content-click="false">
            <template #activator="{ props: activator }">
              <td
                v-bind="activator"
                style="position: sticky; left: 0"
                class="bg-white unset-width pl-4 cursor-pointer"
                v-ripple
              >
                <div
                  :class="[
                    'd-flex align-center pr-3',
                    {
                      'text-primary font-weight-semibold': dayjs(d).isSame(
                        dayjs(),
                        'date'
                      ),
                    },
                  ]"
                >
                  <div class="text-caption" style="min-width: 36px">
                    {{ dayjs(d).format('ddd') }}
                  </div>
                  <div>
                    {{ dayjs(d).format('DD') }}
                  </div>
                </div>
              </td>
            </template>
            <AttendanceUpdateHolidayMenu
              :isBranchOffday="
                Object.values(dateAttendances[d])[0]?.type == 'B'
              "
              :date="d"
              :offdayId="
                branchOffdayLib[d] ? branchOffdayLib[d]?.id : undefined
              "
              :branchId="branch.id"
            />
          </v-menu>
          <td
            v-for="(s, i) in staff"
            :class="[
              'text-caption px-2',
              {
                offday: dateAttendances[d][s.id!]?.type == 'O',
                absent: dateAttendances[d][s.id!]?.type == 'AB',
                'text-black': dateAttendances[d][s.id!]?.attendance,
                'bg-warningLight':
                  dateAttendances[d][s.id!]?.type == 'L' ||
                  (dateAttendances[d][s.id!]?.type == 'B' && i == 0),
              },
            ]"
            :colspan="
              dateAttendances[d][s.id!]?.type == 'B' ? staff?.length : undefined
            "
            :style="{
              display:
                dateAttendances[d][s.id!]?.type == 'B' && i > 0
                  ? 'none'
                  : undefined,
            }"
          >
            <v-tooltip
              v-if="dateAttendances[d][s.id!]?.attendance"
              :disabled="!dateAttendances[d][s.id!]?.isHourlyLeave"
            >
              <template #activator="{ props: activator }">
                <div v-bind="activator" class="d-flex gap-5">
                  <div
                    :class="[
                      {
                        'text-warning':
                          dateAttendances[d][s.id!]?.attendance?.isLate,
                      },
                    ]"
                    v-if="dateAttendances[d][s.id!]?.attendance?.attendedAt"
                  >
                    {{
                      dayjs(
                        dateAttendances[d][s.id!]?.attendance?.attendedAt
                      ).format('hh:mm')
                    }}
                  </div>
                  -
                  <div
                    :class="{
                      'text-error':
                        dateAttendances[d][s.id!]?.attendance?.isLeavingEarly,
                    }"
                    v-if="dateAttendances[d][s.id!]?.attendance?.checkedOutAt"
                  >
                    {{
                      dateAttendances[d][s.id!]?.attendance?.checkedOutAt
                        ? dayjs(
                            dateAttendances[d][s.id!]?.attendance?.checkedOutAt
                          ).format('hh:mm')
                        : ''
                    }}
                  </div>
                </div>
              </template>

              <div class="text-caption">
                Hourly Leave
                <div
                  v-for="(slot, i) in dateAttendances[d][s.id!]?.leave
                    ?.hourlyLeaveSlots"
                  class="d-flex gap-5"
                >
                  <div>{{ dateAttendances[d][s.id!]?.leave?.reasons[i] }}</div>
                  <div>{{ slot }}</div>
                </div>
              </div>
            </v-tooltip>
            <div v-else-if="dateAttendances[d][s.id!]?.type == 'AB'">
              Absent
            </div>
            <div v-else-if="dateAttendances[d][s.id!]?.type == 'B'">
              Branch Offday
            </div>
            <div v-else-if="dateAttendances[d][s.id!]?.type == 'O'">Offday</div>
            <div v-else-if="dateAttendances[d][s.id!]?.type == 'I'"></div>
            <v-tooltip v-else-if="dateAttendances[d][s.id!]?.type == 'L'">
              <template #activator="{ props: activator }">
                <div class="text-truncate" v-bind="activator">
                  {{ dateAttendances[d][s.id!]?.leave.type }}
                </div>
              </template>
              <div>
                <div class="text-caption">
                  {{ dateAttendances[d][s.id!]?.leave.type }}
                </div>
                <div class="text-body-2">
                  {{ dateAttendances[d][s.id!]?.leave?.reasons[0] }}
                </div>
              </div>
            </v-tooltip>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import type { BranchOffdayDTO, StaffDTO } from '@stealzone/shared';

const props = defineProps({
  staff: Array as PropType<StaffDTO[]>,
  dates: Array as PropType<string[]>,
  branchOffdayLib: {
    type: Object as PropType<Record<string, BranchOffdayDTO>>,
    default: {},
  },
  dateAttendances: {
    type: Object as PropType<
      Record<
        string,
        Record<
          string,
          {
            type: 'N' | 'O' | 'AB' | 'AT' | 'S' | 'B' | 'I' | 'L';
            attendance?: any;
            leave?: any;
            isHourlyLeave?: boolean;
          }
        >
      >
    >,
    default: {},
  },
  attendanceSummary: { type: Object, default: {} },
});

const dayjs = useDayjs();

const selectedMonth = defineModel<string>();

const branch = useBranchConfig();

const summaryAttendance = computed(() => {
  return Object.fromEntries(
    Object.entries(props.attendanceSummary ?? {}).map(x => [
      x[0]?.toLowerCase(),
      x[1],
    ])
  );
});

onMounted(() => {
  if (selectedMonth.value == undefined) return;
  const element = document.getElementById(selectedMonth.value);
  element?.scrollIntoView({
    behavior: 'smooth',
    inline: 'center',
    block: 'nearest',
  });
});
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
