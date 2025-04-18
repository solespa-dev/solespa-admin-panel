<template>
  <div class="c-display">
    <div
      v-for="opt in _orderBy(
        props.serviceOption,
        x => x.latestStaffTask?.estStartedAt
      )"
      class="mb-4"
    >
      <div class="body-1 mb-1">
        {{ opt.service?.name }}
        <span class="body-1" v-if="opt.service.enableOption"
          >- {{ opt?.name }}</span
        >
      </div>

      <div
        class="d-flex align-center"
        v-if="
          opt?.latestStaffTask?.estStartedAt &&
          opt?.latestStaffTask?.completedAt == null &&
          opt?.duration > 0
        "
      >
        <div class="subtitle-1" style="width: 220px">
          {{
            $dayjs(opt?.latestStaffTask?.estStartedAt).format(
              'DD.MM.YYYY hh:mm a'
            )
          }}
        </div>
        <v-icon size="18" class="mr-4">mdi-arrow-right</v-icon>
        <div class="subtitle-1" style="width: 220px">
          {{
            data?.find(x => x.serviceOption?.id == opt.id)
              ? $dayjs(
                  data?.find(x => x.serviceOption?.id == opt.id)?.estStartedAt
                ).format('DD.MM.YYYY hh:mm a')
              : '-'
          }}
        </div>
      </div>
      <div v-else>-</div>
    </div>
    <div class="c-loading">
      <v-progress-circular
        v-if="status == 'pending'"
        :width="2"
        color="primary"
        indeterminate
        size="16"
        class="mt-1"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ServiceOptionDTO, StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({
  orderItemId: Number,
  form: Object,
  serviceOption: Array<ServiceOptionDTO>,
});

const branch = useCookieState('branch');

const dayjs = useDayjs();

const { data, status, refresh } = await useCachedGetFetch<StaffTaskDTO[]>(
  () =>
    `staff-task/estimate-date-adjustment/${branch.value.id}/${props.orderItemId}/${dayjs(
      props.form?.date
    )?.format('YYYY-MM-DD')}`,
  { watch: [() => props.form?.date] }
);
</script>

<style lang="scss" scoped>
.c-display {
  background-color: $grey-color;
  padding: 20px;
  border-radius: $primary-border-radius;
  margin-bottom: 15px;
  position: relative;
  .c-loading {
    position: absolute;
    right: 15px;
    bottom: 15px;
  }
}
</style>
