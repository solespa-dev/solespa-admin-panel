<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content v-if="attendance">
      <v-col cols="12" sm="4">
        <CHDraggableDropzone
          fliud
          class="h-100"
          :dKey
          v-slot="{ props: dropzoneProps }"
          @move-in="handleToAttend"
        >
          <div v-bind="dropzoneProps" class="h-100">
            <div class="title-3 mb-2 d-flex justify-center">Attend</div>
            <div class="d-flex flex-column gap-10 align-center">
              <CHDraggableItem
                :dKey
                v-for="event in form.attendedList"
                v-slot="{ activator, props: draggableProps }"
                :value="{ from: 'attend', event }"
              >
                <AttendanceMonthEvent
                  v-bind="{ ...activator, ...draggableProps }"
                  :event="event"
                  style="min-width: 140px; width: fit-content"
                />
              </CHDraggableItem>
            </div>
          </div>
        </CHDraggableDropzone>
      </v-col>
      <v-col cols="12" sm="4">
        <CHDraggableDropzone
          fliud
          class="h-100"
          :dKey
          v-slot="{ props: dropzoneProps }"
          @move-in="handleToLate"
        >
          <div v-bind="dropzoneProps" class="h-100">
            <div class="title-3 mb-2 d-flex justify-center">Late</div>
            <div class="d-flex flex-column gap-10 align-center">
              <CHDraggableItem
                :dKey
                v-for="event in form.lateList"
                v-slot="{ activator, props: draggableProps }"
                :value="{ from: 'late', event }"
              >
                <AttendanceMonthEvent
                  v-bind="{ ...activator, ...draggableProps }"
                  :event="event"
                  style="min-width: 140px; width: fit-content"
                />
              </CHDraggableItem>
            </div>
          </div>
        </CHDraggableDropzone>
      </v-col>
      <v-col cols="12" sm="4">
        <CHDraggableDropzone
          fliud
          class="h-100"
          :dKey
          v-slot="{ props: dropzoneProps }"
          @move-in="handleToAbsent"
        >
          <div v-bind="dropzoneProps" class="h-100">
            <div class="title-3 mb-2 d-flex justify-center">Absent</div>
            <div class="d-flex flex-column gap-10 align-center">
              <CHDraggableItem
                :dKey
                v-for="event in form.absentList"
                v-slot="{ activator, props: draggableProps }"
                :value="{ from: 'absent', event }"
              >
                <AttendanceMonthEvent
                  v-bind="{ ...activator, ...draggableProps }"
                  :event="event"
                  style="min-width: 140px; width: fit-content"
                />
              </CHDraggableItem>
            </div>
          </div>
        </CHDraggableDropzone>
      </v-col>
      <v-col cols="12" class="text-disabled text-caption pt-5 pb-0">
        Note: You can drag and drop to change the category
      </v-col>

      <template #footer-prepend>
        <CHInputSwitch
          label="Set as holiday"
          v-model="isBranchOffday"
          :disabled="disabledOffday || props.item?.date.isBefore($dayjs())"
          hide-details
          density="compact"
        />
      </template>
    </CHForm>
    <CHForm :ch-key="pKeyLeave" h-fit-content style="min-height: 360px" v-else>
      <v-col cols="12" sm="4">
        <div class="title-3 mb-2 d-flex justify-center">Annual Leave</div>
        <div class="d-flex flex-column gap-10 align-center">
          <AttendanceMonthEvent
            :event="event"
            v-for="event in props.item?.events.filter(
              x => x.type == 'Annual Leave'
            )"
            style="min-width: 140px; width: fit-content"
          />
        </div>
      </v-col>
      <v-col cols="12" sm="4">
        <div class="title-3 mb-2 d-flex justify-center">Unpaid Leave</div>
        <div class="d-flex flex-column gap-10 align-center">
          <AttendanceMonthEvent
            :event="event"
            v-for="event in props.item?.events.filter(
              x => x.type == 'Unpaid Leave'
            )"
            style="min-width: 140px; width: fit-content"
          />
        </div>
      </v-col>
      <v-col cols="12" sm="4">
        <div class="title-3 mb-2 d-flex justify-center">Offday</div>
        <div class="d-flex flex-column gap-10 align-center">
          <AttendanceMonthEvent
            :event="event"
            v-for="event in props.item?.events.filter(
              x => x.type == 'Offday Switching'
            )"
            style="min-width: 140px; width: fit-content"
          />
        </div>
      </v-col>
      <template #footer-prepend>
        <CHInputSwitch
          label="Set as holiday"
          v-model="isBranchOffday"
          :disabled="disabledOffday || props.item?.date.isBefore($dayjs())"
          hide-details
          density="compact"
        />
      </template>
    </CHForm>
  </CHCard>
</template>

<script setup lang="ts">
import type { StaffDTO, UpdateStaffAttendanceDTO } from '@stealzone/shared';

const props = defineProps({
  close: Function,
  item: Object,
  attendance: Boolean,
  offday: Object,
  staff: Array,
});

const branch = useBranchConfig();

const dKey = 'attendance';

const disabledOffday = ref(false);
const isBranchOffday = ref(props.offday != undefined);

const pKey = 'staff-attendance';
const { form, setForm } = useForm<UpdateStaffAttendanceDTO>({
  url: { update: `/staff-attendance/update/${toDateString(props.item?.date)}` },
  key: pKey,
  appearance: {
    header: () => ({
      title: toDateString(props.item?.date),
      noTitlePrefix: true,
    }),
  },
  mode: 'update',
});

const pKeyLeave = 'manage-leave';
useForm({
  key: pKeyLeave,
  appearance: {
    header: () => ({
      title: toDateString(props.item?.date),
      noTitlePrefix: true,
    }),
    footer: false,
  },
});

const handleToAttend = (v: { from: string; event: { staff: StaffDTO } }) => {
  console.log(v.from);
  if (v.from == 'attend') return;
  form.value.attendedList.push(v.event);
  form.value.lateList = form.value.lateList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
  form.value.absentList = form.value.absentList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
};

const handleToLate = (v: { from: string; event: { staff: StaffDTO } }) => {
  if (v.from == 'late') return;
  form.value.lateList.push(v.event);
  form.value.attendedList = form.value.attendedList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
  form.value.absentList = form.value.absentList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
};

const handleToAbsent = (v: { from: string; event: { staff: StaffDTO } }) => {
  if (v.from == 'absent') return;
  form.value.absentList.push(v.event);
  form.value.attendedList = form.value.attendedList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
  form.value.lateList = form.value.lateList.filter(
    x => x.staff?.id != v.event.staff?.id
  );
};

watch(
  () => props.item,
  x => {
    const attendedList = [];
    const lateList = [];
    const absentList = [];
    for (const y of x?.events ?? []) {
      if (y?.isAttended && !y?.isLate) attendedList.push(y);
      else if (y?.isLate) lateList.push(y);
      else if (y?.isAbsent) absentList.push(y);
    }
    setForm({ attendedList, lateList, absentList });
  },
  { immediate: true }
);

watch(isBranchOffday, async x => {
  disabledOffday.value = true;
  if (!x) {
    await useDeleteFetch(`/branch-offday/${props.offday?.id}`);
  } else {
    await usePostFetch(`/branch-offday`, {
      body: {
        branch: { id: branch.value?.id },
        date: props.item?.date?.format('YYYY-MM-DD'),
      },
    });
  }
  disabledOffday.value = false;
});
</script>

<style lang="scss" scoped>
.c-set-holiday {
  padding-top: 20px;
  border-top: 1px solid $grey-color;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
