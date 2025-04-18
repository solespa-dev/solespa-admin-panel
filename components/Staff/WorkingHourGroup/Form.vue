<template>
  <CHForm :pKey local @submit="handleSubmit">
    <v-col cols="12" lg="9">
      <!-- <CoreDataCalendar
          v-bind="weeklyCalendarInterval"
          :data="form.id ? undefined : newWorkingHour"
          :useModel="useStaffWorkingHourModel"
          :transform="useEventTransform"
          :target="{ staffWorkingHourGroup: { id: form.id } }"
          :internalDuration="60"
          @click:event="handleSelectEvent"
          hideHeader
          hideDate
          hideIndicator
          :selectedIds="selectedEventIds"
        /> -->
    </v-col>
    <v-col cols="12" lg="3">
      <v-row class="top">
        <v-col cols="12" class="col">
          <CHInputText
            v-model="form.name"
            label="Working Hour Template Name"
            required
          />
        </v-col>
      </v-row>
      <div class="bottom">
        <div class="d-flex subtitle gap-8">
          <v-btn
            v-if="isUpdate"
            @click="selectedEventIds = []"
            icon="mdi-chevron-left"
            flat
            size="sm"
          />
          <div>{{ isUpdate ? 'Edit' : 'Add' }} Time Slot</div>
        </div>
        <!-- <CHForm
          :useModel="
            () =>
              useStaffWorkingHourModel(
                form.id ? { staffWorkingHourGroup: { id: form.id } } : undefined
              )
          "
          :handleSubmit="form.id ? handleAddTimeSlot : handleAddTimeSlotLocally"
          :item="editTargetItem"
        >
          <template v-slot="x">
            <v-col cols="12" class="px-0 col">
              <CHInputSelect
                v-model="x.form.days"
                label="Days"
                :useOptions="useDayOptions"
                required
                multiple
              />
            </v-col>
            <v-col cols="12" class="px-0 col">
              <CHInputTime
                v-model="x.form.startedAt"
                label="Start At"
                required
                :max="getMinTime(x.form.endedAt, maxTime)"
                :min="minTime"
              />
            </v-col>
            <v-col cols="12" class="px-0 col">
              <CHInputTime
                v-model="x.form.endedAt"
                label="End At"
                required
                :min="getMaxTime(x.form.startedAt, minTime)"
                :max="maxTime"
              />
            </v-col>
            <v-col cols="12" class="px-0 col">
              <div class="d-flex gap-10 justify-space-between">
                <div>
                  <CHButton
                    v-if="isUpdate"
                    color="error"
                    @click="
                      () =>
                        form.id
                          ? handleDeleteTimeSlot()
                          : handleDeleteTimeSlotLocally()
                    "
                    icon="mdi-delete"
                  />
                </div>
                <CHButton submit>{{ isUpdate ? 'Save' : 'Add' }} </CHButton>
              </div>
            </v-col>
          </template>
        </CHForm> -->
      </div>
    </v-col>

    <template #actionsPrepend="{ isUpdate, form }">
      <CHInputSwitch v-model="form.active" label="Active" hide-details />
    </template>
    <template #actionsAppend="{ isUpdate, form }">
      <CHDialogButton
        v-if="isUpdate"
        text="delete"
        color="error"
        icon="mdi-delete"
        variant="outlined"
      >
        <CorePromptConfirmationDelete @confirm="handleDelete" />
      </CHDialogButton>
    </template>
  </CHForm>
</template>
<script setup lang="ts">
import type { StaffWorkingHourGroupDTO } from '@stealzone/shared';

const minTime = ref('10:00');
const maxTime = ref('23:00');

const props = defineProps({ item: Object, fixedFields: [Object, String] });

const reg = useRefreshState('data');

const pKey = 'working-hour-group';
const { form, setForm, reset } = useForm<StaffWorkingHourGroupDTO>(
  pKey,
  pKey,
  {},
  { preferences: { title: 'Working Hour Template' } }
);

const newWorkingHour = ref<any>([]);
const nextWorkingHour = ref(0);
const selectedEventIds = ref<Array<number | string>>([]);
const editTargetItem = ref();
const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();

const isUpdate = computed(() => !_isEmpty(selectedEventIds.value));

const getMinTime = (x: string, y: string) =>
  parseInt(x) > parseInt(y) ? y : x;
const getMaxTime = (x: string, y: string) =>
  parseInt(x) < parseInt(y) ? y : x;

const resetSelection = (id?: number | string) => {
  if (id !== undefined && !selectedEventIds.value.includes(id)) return false;
  selectedEventIds.value = [];
  editTargetItem.value = undefined;
};

const handleSelectEvent = (e: any, events: [], rawEvent: []) => {
  if (resetSelection(e.id)) return;
  selectedEventIds.value = [e.id];
  editTargetItem.value = useStaffWorkingHourModel(
    rawEvent.find(x => x.id == e.id)
  );
};

// locally =================================================================

const handleAddTimeSlotLocally = async (
  model: Model,
  submitHandler: SaveHandler,
  afterSubmitHandler: AfterSaveHandler,
  handleReset: Function
) => {
  const form = Object.assign({}, toRaw(model.value.form));
  if (form.id != null) {
    const index = newWorkingHour.value.findIndex(x => form.id == x.id);
    newWorkingHour.value[index] = form;
  } else {
    newWorkingHour.value.push({ ...form, id: nextWorkingHour.value });
    nextWorkingHour.value++;
  }
  handleReset();
  resetSelection();
  return { status: { value: 'error' } };
};

const handleDeleteTimeSlotLocally = async () => {
  if (!editTargetItem.value) return;
  const index = newWorkingHour.value.findIndex(
    x => editTargetItem.value.id == x.id
  );
  newWorkingHour.value.splice(index, 1);
  resetSelection();
};

// remotely =================================================================

const handleAddTimeSlot = async (
  model: Model,
  submitHandler: SaveHandler,
  afterSubmitHandler: AfterSaveHandler,
  handleReset: Function
) => {
  const res = await submitHandler();
  handleReset();
  resetSelection();
  return res;
};

const handleDeleteTimeSlot = async () => {
  if (!editTargetItem.value) return;
  await useDeleteFetch<number>(
    `/staff-working-hour/${editTargetItem.value.id}`
  );
  resetSelection();
  reg.refresh('staff-working-hour');
};

// WORKING HOUR GROUP =================================================================
const handleSubmit = async (
  model: Model,
  submitHandler: SaveHandler,
  afterSubmitHandler: AfterSaveHandler
) => {
  const form = model.value.form;
  if (form.id == undefined)
    form.staffWorkingHour = newWorkingHour.value.map((x: any) =>
      _omit({ ...x, days: x.days.map((y: { id: number }) => y.id ?? y) }, [
        'id',
      ])
    );
  return afterSubmitHandler((await submitHandler(form)) as ResponsePayload);
};

const handleDelete = async () => {
  await useDeleteFetch<number>(`/staff-working-hour-group/${props.item.id}`);
  reg.refresh('staff-working-hour-group');
  popActiveQueue('dialog');
  popActiveQueue('dialog');
};
</script>

<style lang="scss" scoped>
.top {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid $grey-color;
}
.bottom {
  padding-top: 24px;
  gap: 12px;
  .subtitle {
    @extend .title-2;
    margin-bottom: 12px;
  }
}
</style>
