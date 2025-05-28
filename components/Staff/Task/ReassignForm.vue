<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col mb-4" style="text-align: center">
        <div class="body-1">Are you sure you want to reassign this task?</div>
        <div class="subtitle-1 mt-3">
          This action will reassign all relevant tasks for this item that are
          incomplete to the selected assignee.
        </div>
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSelect
          v-model="form.to"
          label="Please select the intended assignee"
          :useOptions="useWorkingHourStaffOptions"
          required
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-divider {
  width: 100%;
  border-bottom: 1px solid $grey-color;
  margin-bottom: 18px;
}
</style>
<script setup lang="ts">
import type { ReassignDTO, StaffDTO } from '@stealzone/shared';

const props = defineProps({
  taskId: Number,
  staffOptions: { type: Array<StaffDTO>, default: [] },
  close: Function,
});

const stack = useStackState();

const pKey = 'staff-task/reassign';
const { form, setForm, reset, isUpdate } = useForm<ReassignDTO>({
  key: pKey,
  url: pKey,
  appearance: { header: { title: 'Reassign Task' } },
});

watch(
  () => props.taskId,
  x => setForm({ task: { id: x } }),
  { immediate: true }
);
</script>
