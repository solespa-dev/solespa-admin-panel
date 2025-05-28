<template>
  <div class="c-staff-task-info">
    <div class="d-flex flex-column gap-15">
      <div>
        <div
          :class="[
            'd-flex gap-10 justify-space-between',
            { 'align-center': !serviceOption?.name },
          ]"
        >
          <div>
            <div class="title-2" style="line-height: 110%">
              {{ serviceOption?.service?.name }}
            </div>
            <div class="body-1">{{ serviceOption?.name }}</div>
          </div>
          <div class="d-flex gap-5">
            <!-- <CoreChip type="error" v-if="props.forTask ? props.focusedTask?.isOverdue : props.focusedTask?.isTouchUpOverdue">Overdue</CoreChip> -->
            <CoreChip :type="status?.type">{{ status?.value }}</CoreChip>
          </div>
        </div>
        <StaffTaskTag :task="focusedTask" :orderItem class="mt-2" />
      </div>
      <div>
        <OrderDetailBaseInfo label="Assigned To">
          {{ focusedTask?.staff?.name }}
        </OrderDetailBaseInfo>
        <OrderDetailBaseInfo
          :label="`${props.forTask ? 'Estimated ' : ''}Start At`"
        >
          {{
            noDuration ||
            focusedTask?.[props.forTask ? 'estStartedAt' : 'startedAt'] == null
              ? '-'
              : $dayjs(
                  focusedTask?.[props.forTask ? 'estStartedAt' : 'startedAt']
                )?.format('DD.MM.YYYY, hh:mm a')
          }}
        </OrderDetailBaseInfo>
        <OrderDetailBaseInfo
          :label="`${props.forTask ? 'Estimated ' : ''}End At`"
        >
          {{
            noDuration ||
            focusedTask?.[props.forTask ? 'estEndedAt' : 'completedAt'] == null
              ? '-'
              : $dayjs(
                  focusedTask?.[props.forTask ? 'estEndedAt' : 'completedAt']
                )?.format('DD.MM.YYYY, hh:mm a')
          }}
        </OrderDetailBaseInfo>
        <v-divider class="my-2" />
        <OrderDetailBaseInfo label="Touch Up Date" v-if="!props.forTask">
          {{
            focusedTask?.touchedUpAt
              ? $dayjs(focusedTask?.touchedUpAt)?.format('DD.MM.YYYY, hh:mm a')
              : '-'
          }}
        </OrderDetailBaseInfo>
        <OrderDetailBaseInfo label="Touch Up Due Date" v-if="!props.forTask">
          {{
            noDuration ||
            focusedTask?.[props.forTask ? 'estEndedAt' : 'completedAt'] == null
              ? '-'
              : $dayjs(focusedTask?.touchUpDueDate)?.format(
                  'DD.MM.YYYY, hh:mm a'
                )
          }}
        </OrderDetailBaseInfo>
      </div>

      <div class="c-dropzone">
        <!-- <div class="title-4 mb-2">Before:</div> -->
        <div
          class="mx-1"
          v-if="
            isStaffPortal &&
            _isEmpty(orderItem?.imageBeforeKeys) &&
            !hideAction &&
            focusedTask?.archivedAt == null
          "
        >
          <StaffPortalOrderItemImageUploader
            v-model="imageBeforeKeys"
            v-model:loading="uploading"
          />
        </div>
        <div
          class="text-disabled text-body-2"
          v-else-if="_isEmpty(orderItem?.imageBeforeKeys)"
          style="min-height: 70px"
        >
          Empty
        </div>
        <div class="d-flex overflow-x-auto gap-10" v-else>
          <div
            v-for="image in orderItem?.imageBeforeKeys"
            style="min-width: 140px"
            class="rounded-lg overflow-hidden"
            :key="image"
          >
            <CHObject :objectKey="image" hide-action />
          </div>
        </div>
      </div>
    </div>

    <OrderDetailBaseActionBar
      v-if="
        !noDuration &&
        !hideAction &&
        focusedTask?.archivedAt == null &&
        !isStaffPortal
      "
      label="Reassign Task"
      description="Reassign task to another staff manually."
    >
      <CHDialog button="Reassign" width="600">
        <StaffTaskReassignForm :taskId="focusedTask?.id" />
      </CHDialog>
    </OrderDetailBaseActionBar>
    <!-- start ======================================================================== -->

    <div v-if="isStaffPortal">
      <OrderDetailBaseActionBar
        v-if="
          !$dayjs(focusedTask?.estStartedAt).isSame($dayjs(), 'date') &&
          allTaskDone == 'false'
        "
        label="Unable to Start Task"
        description="Please complete all tasks for today before starting this task."
      />
      <OrderDetailBaseActionBar
        v-else-if="
          attended == 'true' &&
          _isEmpty(focusedTask?.startedAt) &&
          !hideAction &&
          focusedTask?.archivedAt == null
        "
        label="Start Your Task"
        description="Please take a photo before starting the task."
      >
        <CHButton
          @click="handleStart"
          :disabled="
            _isEmpty(orderItem?.imageBeforeKeys) &&
            (imageBeforeKeys.length < 1 || startPending)
          "
          :loading="uploading"
        >
          Start
        </CHButton>
      </OrderDetailBaseActionBar>
      <!-- complete ======================================================================== -->
      <OrderDetailBaseActionBar
        v-else-if="
          attended == 'true' &&
          _isEmpty(focusedTask?.completedAt) &&
          !hideAction &&
          focusedTask?.archivedAt == null
        "
        label="Mark as complete"
      >
        <CHButton @click="handleComplete" color="success">Confirm</CHButton>
      </OrderDetailBaseActionBar>
      <!-- redo ======================================================================== -->
      <OrderDetailBaseActionBar
        v-else-if="
          attended == 'true' && !hideAction && focusedTask?.archivedAt == null
        "
        label="Redo the task"
      >
        <CHButton
          @click="handleRedo"
          color="error"
          :disabled="orderItem?.status != 'TU'"
        >
          Redo
        </CHButton>
      </OrderDetailBaseActionBar>
      <OrderDetailBaseActionBar
        v-else-if="attended == 'false'"
        label="Sign Attendance"
        description="Please sign your attendance before starting the task."
      >
      </OrderDetailBaseActionBar>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemDTO, ServiceOptionDTO } from '@stealzone/shared';

const props = defineProps({
  serviceOption: Object as PropType<ServiceOptionDTO>,
  orderItem: Object as PropType<OrderItemDTO>,
  hideAction: Boolean,
  reassignModel: Object,
  forTask: Boolean,
});

const route = useRoute();

const uploading = ref(false);

const { staffOptions } = useSharedState();

const regAttendance = useRefreshState('attendance');
const regTask = useRefreshState('staff-task');
const { data: attended } = useCachedGetFetch<string>(
  `/staff-attendance/staff-portal/check-today`,
  { watch: [regAttendance.state] }
);

const { data: allTaskDone } = useCachedGetFetch<string>(
  `/staff-task/check-today-all-task-complete`,
  { watch: [regTask.state] }
);

const isStaffPortal = computed(() => route.path.startsWith('/staff-portal'));

const focusedTask = computed(() => props.serviceOption?.latestStaffTask);

const { staffTaskConvertor } = useStatus();

const status = computed(() => staffTaskConvertor(focusedTask.value?.status));
const noDuration = computed(() => (props.serviceOption?.duration ?? 0) <= 0);

const snakbar = useSnackbar();
const startPending = ref(false);

const imageBeforeKeys = useCookieState('staff-task-temp-images');

const handleStart = () => {
  startPending.value = true;
  usePatchFetch(`/staff-task/start/${focusedTask.value?.id}`, {
    body: { imageBeforeKeys: imageBeforeKeys.value },
    onSuccess: () => {
      snakbar.success('Task Started! 💪🏻');
      imageBeforeKeys.value = [];
    },
    onError: () => (startPending.value = false),
  });
};
const handleComplete = () =>
  usePatchFetch(`/staff-task/complete/${focusedTask.value?.id}`, {
    onSuccess: () => snakbar.success('Task Completed! 🥳🎉'),
  });
const handleRedo = () =>
  usePatchFetch(`/staff-task/redo/${focusedTask.value?.id}`, {
    onSuccess: () => snakbar.success('Task Redo! 🥺'),
  });
</script>

<style lang="scss" scoped>
.c-staff-task-info {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 15px;
  height: fit-content;
  padding-bottom: 20px;
  justify-content: space-between;
  height: 100%;
  overflow-x: hidden;
  .c-dropzone {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}

.c-tag {
  gap: 3px;
  padding: 3px;
  padding-right: 5px;
  border-radius: 150px;
  .caption {
    font-weight: 500 !important;
    letter-spacing: 0.5px;
  }
}

.type {
  min-width: 12px;
  min-height: 12px;
  max-width: 12px;
  max-height: 12px;
  border-radius: 150%;
}

.express-task {
  background-color: $primary-light-color;
  color: $primary-color;
  .type {
    background-color: $primary-color;
  }
}

.redo-task {
  background-color: $error-color;
  color: $error-dark-color;
  .type {
    background-color: $error-dark-color;
  }
}

.has-remark-task {
  background-color: $blue-color;
  color: $info-color;
  .type {
    background-color: $info-color;
  }
}

.adjusted-task {
  background-color: $warning-color;
  color: $warning-dark-color;
  .type {
    background-color: $warning-dark-color;
  }
}

.returned-task {
  background-color: $orange-color;
  color: $orange-dark-color;
  .type {
    background-color: $orange-dark-color;
  }
}
</style>
