<template>
  <CHDialog>
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18">mdi-table-arrow-right</v-icon>
          <div class="body-1">Export</div>
        </div>
      </v-list-item>
    </template>
    <CHCard>
      <CHContainer>
        <h3>Setting</h3>
      </CHContainer>
      <CHContainer>
        <div class="d-flex gap-10 mb-3">
          <div class="flex-1 text-body-1">
            Staff: <b>{{ staffName }}</b>
          </div>
          <div class="flex-1 text-body-1">
            Month: <b>{{ month }}</b>
          </div>
        </div>
        <!-- <div class="mb-3">
          <CHInputText hideDetails v-model="penaltyLimit" label="Reject Penalty Limit" number />
        </div> -->
        <v-checkbox v-model="taskComplete" label="Task Complete" hide-details />
        <v-checkbox
          v-model="taskCompleteEarly"
          label="Task Complete (Early)"
          hide-details
        />
      </CHContainer>
      <!-- <v-checkbox v-model="penaltyReturn" label="Penalty (Return Service)" hide-details />
        <v-checkbox v-model="penaltyReject" label="Penalty (Reject Service)" hide-details /> -->
      <CHContainer>
        <CHButton
          class="w-100"
          @click="handleExport"
          :disabled="!taskComplete && !taskCompleteEarly"
          :loading
        >
          Export
        </CHButton>
      </CHContainer>
    </CHCard>
  </CHDialog>
</template>

<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';
import exportFromJSON from 'export-from-json';
const props = defineProps({
  staffName: String,
  month: String,
  selectedStaff: Object,
  focusDate: Object,
});

const taskComplete = ref(false);
const taskCompleteEarly = ref(false);
const penaltyReturn = ref(false);
const penaltyReject = ref(false);

const dayjs = useDayjs();

const loading = ref(false);

const handleExport = async () => {
  loading.value = true;
  if (taskComplete.value)
    new Promise(async resolve => {
      const result = await useGetFetch<StaffTaskDTO[]>(
        () =>
          `/staff-task/task-commission/${props.selectedStaff?.id ?? 0}/${props.focusDate?.format(
            'YYYY-MM-DD'
          )}/all-task`
      );

      const data = (result ?? ([] as StaffTaskDTO[]))?.map(x => {
        return {
          'Order No': x.orderItem?.order?.no,
          Item: `#${x.orderItem?.no}`,
          'Item Category': x.orderItem?.itemCategory?.name,
          Service: `${x?.serviceOption?.service?.name}${x.serviceOption?.name ? ` - ${x.serviceOption?.name}` : ''}`,
          'Est. Start': dayjs(x.estStartedAt).format('DD-MM-YYYY hh:mm a'),
          'Est. End': dayjs(x.estEndedAt).format('DD-MM-YYYY hh:mm a'),
          Start: dayjs(x.startedAt).format('DD-MM-YYYY hh:mm a'),
          End: dayjs(x.completedAt).format('DD-MM-YYYY hh:mm a'),
          Version: x.version,
          Commission: x?.serviceOption?.onTimeCommision,
        };
      });

      const fileName = `${props.staffName}-${props.month}-task-commission`;
      const exportType = exportFromJSON.types.csv;

      exportFromJSON({ data, fileName, exportType });

      resolve(null);
    });

  if (taskCompleteEarly.value)
    new Promise(async resolve => {
      const result = await useGetFetch<StaffTaskDTO[]>(
        () =>
          `/staff-task/early-commission/${props.selectedStaff?.id ?? 0}/${props.focusDate?.format(
            'YYYY-MM-DD'
          )}/all-task`
      );

      const data = (result ?? ([] as StaffTaskDTO[]))?.map(x => {
        return {
          'Order No': x.orderItem?.order?.no,
          Item: `#${x.orderItem?.no}`,
          'Item Category': x.orderItem?.itemCategory?.name,
          Service: `${x?.serviceOption?.service?.name}${x.serviceOption?.name ? ` - ${x.serviceOption?.name}` : ''}`,
          'Est. Start': dayjs(x.estStartedAt).format('DD-MM-YYYY hh:mm a'),
          'Est. End': dayjs(x.estEndedAt).format('DD-MM-YYYY hh:mm a'),
          Start: dayjs(x.startedAt).format('DD-MM-YYYY hh:mm a'),
          End: dayjs(x.completedAt).format('DD-MM-YYYY hh:mm a'),
          Version: x.version,
          Commission: x?.serviceOption?.earlyCommision,
        };
      });

      const fileName = `${props.staffName}-${props.month}-early-commission`;
      const exportType = exportFromJSON.types.csv;

      exportFromJSON({ data, fileName, exportType });

      resolve(null);
    });

  loading.value = false;

  // const { data: returnPenalty, pending: returnPenaltyPending } = useGetFetch(
  //   () =>
  //     `/staff-task-return-tracking/return-penalty/${selectedStaff.value?.id ?? 0}/${focusDate.value.format(
  //       "YYYY-MM-DD"
  //     )}`
  // );
  // const { data: rejectPenalty, pending: rejectPenaltyPending } = useGetFetch(
  //   () =>
  //     `/qc-tracking/reject-penalty/${selectedStaff.value?.id ?? 0}/${focusDate.value.format("YYYY-MM-DD")}/${
  //       penaltyLimit.value
  //     }`
  // );
};
</script>

<style lang="scss" scoped></style>
