<template>
  <CHForm
    :ch-key="pKey"
    h-fit-content
    @success="reset()"
    layout="unset"
    :disabled="
      form.dates.length == 0 &&
      ['Annual Leave', 'Paternity Leave', 'Unpaid Leave'].includes(form.type)
    "
  >
    <div class="overflow-auto" style="max-height: 60vh">
      <div class="d-flex flex-column overflow-hidden">
        <CHContainer
          v-if="pageIndex == 0"
          class="d-flex flex-column gap-10 mb-3"
        >
          <div class="text-body-1 mb-1 font-weight-semibold text-center">
            Please select leave type
          </div>

          <CHButton
            class="mx-3"
            style="height: 48px"
            @click="handleLeave('Annual Leave')"
            :disabled="annualLeaveBalance == 0"
          >
            Annual Leave
          </CHButton>
          <CHButton
            class="mx-3"
            style="height: 48px"
            @click="handleLeave('Paternity Leave')"
            :disabled="paternityLeaveBalance == 0"
          >
            Paternity Leave
          </CHButton>
          <CHButton
            class="mx-3"
            style="height: 48px"
            @click="handleLeave('Unpaid Leave')"
          >
            Unpaid Leave
          </CHButton>
          <CHButton
            class="mx-3"
            style="height: 48px"
            @click="handleLeave('Offday Switching')"
          >
            Offday Switching
          </CHButton>
          <CHButton
            class="mx-3"
            style="height: 48px"
            @click="handleLeave('Hourly Leave')"
          >
            Hourly Leave
          </CHButton>
        </CHContainer>
        <CHContainer v-else class="px-7">
          <div class="d-flex align-center mb-5 justify-space-between">
            <div>
              <v-btn
                flat
                @click="pageIndex = 0"
                variant="text"
                rounded="lg"
                class="pl-0 pr-2"
              >
                <Icon
                  size="24"
                  name="material-symbols:chevron-left-rounded"
                ></Icon>
                <div class="font-weight-semibold text-capitalize">Back</div>
              </v-btn>
            </div>
            <div class="d-flex gap-10 align-center">
              <h3 class="font-weight-semibold">{{ form.type }}</h3>
              <div class="type-prefix"></div>
            </div>
          </div>
          <v-row dense>
            <v-col cols="12" v-if="form.type == 'Hourly Leave'">
              <div class="mb-2">
                <CHInputSelect
                  v-model="form.tag"
                  :options="tagOptions"
                  :return-object="false"
                  label="Count As"
                  required
                  hide-details
                />
              </div>
            </v-col>

            <v-col
              cols="12"
              v-if="
                ['Annual Leave', 'Paternity Leave', 'Unpaid Leave'].includes(
                  form.type
                )
              "
            >
              <div class="mb-2">
                <CHInputDatePicker
                  v-model="form.dates"
                  :min="$dayjs().format('YYYY-MM-DD')"
                  :allowedDates="allowedDates"
                  label="Dates"
                  multiple
                  required
                  hide-details
                />
              </div>
            </v-col>
            <v-col cols="12" v-else>
              <div class="mb-2">
                <CHInputDatePicker
                  v-model="form.date"
                  :min="$dayjs().format('YYYY-MM-DD')"
                  :allowedDates="allowedDates"
                  label="Date"
                  required
                  hide-details
                />
              </div>
            </v-col>

            <v-col cols="12" v-if="form.type == 'Offday Switching'">
              <div class="mb-2">
                <CHInputDatePicker
                  v-model="form.switchFrom"
                  label="Switch From"
                  :allowedDates="allowedOffday"
                  required
                  hide-details
                />
              </div>
            </v-col>

            <v-col cols="12">
              <CHInputText v-model="form.reason" label="Reason" required />
            </v-col>

            <v-col cols="12" v-if="form.type == 'Hourly Leave'">
              <div class="mb-3 ml-1 text-body-2 text-grey">
                Please select slots to apply
              </div>
              <StaffPortalAttendanceHourlyPicker
                :date="form.date"
                v-model:start="form.startTime"
                v-model:end="form.endTime"
                :hoursApplied
              />
            </v-col>
          </v-row>
        </CHContainer>
      </div>
    </div>
  </CHForm>
</template>

<script setup lang="ts">
import type { StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({
  dateDisabledSelect: Array,
  offdayOccupied: Array,
  hoursApplied: Object as PropType<Record<string, string[]>>,
  annualLeaveBalance: Number,
  paternityLeaveBalance: Number,
});

const { data } = useCachedGetFetch<Array<number>>('/staff/staff-portal/offday');
const { data: switchableOffdays } = useCachedGetFetch<string[]>(
  () => '/staff-leave/staff-portal/switchable-offday'
);

const dayjs = useDayjs();

const pKey = 'staff-leave/staff-portal';

const pageIndex = ref(0);

const { form, setForm, reset, isUpdate } = useForm<
  StaffLeaveDTO & { dates: string[] }
>({
  key: pKey,
  url: pKey,
  defaultValue: {
    date: dayjs().format('YYYY-MM-DD'),
    dates: [],
    tag: 'U',
  },
  appearance: {
    header: { title: 'Leave App.', noTitlePrefix: true },
    footer: () => ({
      button: {
        save: pageIndex.value == 0 ? false : 'Save & Apply',
        reset: false,
      },
    }),
  },
});

watch(
  () => form.value.dates,
  (newV, oldV) => {
    if (_isEqual(newV, oldV)) return;
    form.value.dates = form.value.dates.map(d => dayjs(d).format('YYYY-MM-DD'));
  }
);

const tagOptions = computed(() => {
  const options = [{ id: 'U', optionName: 'Unpaid Leave' }];
  if (props.annualLeaveBalance != 0)
    options.push({ id: 'A', optionName: 'Annual Leave' });
  if (props.paternityLeaveBalance != 0)
    options.push({ id: 'P', optionName: 'Paternity Leave' });

  return options;
});

watch(
  switchableOffdays,
  () => {
    if (form.value.switchFrom == undefined && switchableOffdays.value) {
      form.value.switchFrom = switchableOffdays.value![0];
    }
  },
  { immediate: true }
);

const allowedDates = (x: number) => {
  return (
    !props.dateDisabledSelect?.includes(dayjs(x).format('YYYY-MM-DD')) &&
    !data.value?.includes(dayjs(x).day() != 0 ? dayjs(x).day() : 7)
  );
};

const allowedOffday = (x: number) => {
  return (
    !props.offdayOccupied?.includes(dayjs(x).format('YYYY-MM-DD')) &&
    switchableOffdays.value?.includes(dayjs(x).format('YYYY-MM-DD'))
  );
};

const handleLeave = (leaveType: string) => {
  form.value.type = leaveType;
  pageIndex.value = 1;
};
</script>

<style lang="scss" scoped>
.c-form {
  min-height: 540px;
  height: fit-content;
  background-color: white;
  border-radius: $secondary-border-radius;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.type-prefix {
  width: 5px;
  height: 30px;
  background-color: $primary-color;
}
</style>
