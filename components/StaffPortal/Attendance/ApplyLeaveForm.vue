<template>
  <CHForm :ch-key="pKey" h-fit-content @success="reset()">
    <v-col cols="12" class="col">
      <CHInputSelect
        :disabled="isUpdate"
        v-model="form.type"
        label="Leave Type"
        :options="leaveTypeOptions"
        :return-object="false"
        required
        number
      />
    </v-col>

    <v-col cols="12" class="col">
      <CHInputDatePicker
        v-model="form.date"
        label="Date"
        required
        :min="$dayjs().format('YYYY-MM-DD')"
        :allowedDates="allowedDates"
      />
    </v-col>

    <v-col cols="12" class="col" v-if="form.type == 'Offday Switching'">
      <CHInputSelect
        v-model="form.switchFrom"
        label="Switch From"
        required
        :options="switchableOffdays"
        :return-object="false"
      />
    </v-col>

    <v-col cols="12" class="col">
      <CHInputText v-model="form.reason" label="Reason" required />
    </v-col>

    <template #footer-prepend>
      <div class="d-flex gap-8">
        <CHButtonConfirm
          v-if="form.id"
          @success="stack.pop"
          :deleteUrl="`staff-leave/${form.id}`"
          button="Delete"
          button-color="error"
          button-variant="tonal"
        />
      </div>
    </template>
  </CHForm>
</template>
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
</style>
<script setup lang="ts">
import type { StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object,
  dateDisabledSelect: Array,
  switchOffday: Boolean,
});

const stack = useStackState();

const { data } = useCachedGetFetch<Array<number>>('/staff/staff-portal/offday');
const { data: switchableOffdays } = useCachedGetFetch(
  () => '/staff-leave/staff-portal/switchable-offday'
);

const dayjs = useDayjs();

const pKey = 'staff-leave/staff-portal';
const { form, setForm, reset, isUpdate } = useForm<StaffLeaveDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { date: dayjs().format('YYYY-MM-DD') },
  appearance: {
    header: { title: 'Leave Application', noTitlePrefix: true },
    footer: { button: { save: 'Save & Apply', reset: false } },
  },
});

watch(
  () => props.item,
  x => {
    if (x) setForm(x);
  },
  { immediate: true, deep: true }
);

const allowedDates = (x: Date) =>
  !props.dateDisabledSelect?.includes(dayjs(x).format('DD-MM-YYYY')) &&
  !data.value?.includes(dayjs(x).day() != 0 ? dayjs(x).day() : 7);
</script>
