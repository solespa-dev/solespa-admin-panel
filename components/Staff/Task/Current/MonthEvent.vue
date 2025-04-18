<template>
  <CHDialog width="1000">
    <template #activator="{ props: activator }">
      <div v-bind="activator" v-ripple>
        <div
          :class="[
            'c-event-content',
            {
              'express-event': props.event?.isExpress,
              'redo-event': props.event?.isRedoTask,
              'adjusted-event': props.event?.orderItem?.isDateAdjusted,
            },
          ]"
        >
          <div class="d-flex align-center gap-8">
            <div :class="['status', status.type]"></div>
            <div class="body-2">
              #{{ props.event?.orderItem?.order?.no }} -
              {{ props.event?.orderItem?.no }}
            </div>
          </div>
          <v-icon
            color="yellow-darken-2"
            size="16"
            v-if="props.event?.orderItem?.isExpress"
          >
            mdi-flash
          </v-icon>
          <div
            v-else
            :class="[
              'caption',
              {
                'success-text': dayLeft > 5,
                'warning-text': dayLeft >= 0 && dayLeft <= 5,
              },
            ]"
            style="font-weight: 700"
          >
            {{ dayLeft }}
          </div>
        </div>
      </div>
    </template>
    <StaffTaskCard :staffTaskId="event?.id" />
  </CHDialog>
</template>

<script setup lang="ts">
import type { Dayjs } from 'dayjs';

const props = defineProps({
  event: Object,
  staffOptions: Array,
  date: Object as PropType<Dayjs>,
});
const dayjs = useDayjs();

const duration = computed(() => {
  return dayjs(props.event?.end).diff(props.event?.start, 'minute', true);
});
const { staffTaskConvertor } = useStatus();

const status = computed(() => staffTaskConvertor(props.event?.status));
const dayLeft = computed(() =>
  dayjs(props.event?.exptCompleteAt).diff(props.date, 'day')
);
</script>

<style lang="scss" scoped>
.c-event-content {
  display: flex;
  align-items: center;
  height: 100%;
  background-color: white;
  border-radius: $xsallest-border-radius;
  padding: 1px 10px;
  cursor: pointer;
  gap: 6px;
  justify-content: space-between;
  .status {
    background-color: $success-dark-color;
    min-width: 10px;
    max-width: 10px;
    min-height: 10px;
    max-height: 10px;
    border-radius: 150%;
    border: 1px solid white;
  }

  .pending {
    background-color: $grey-dark-color;
  }
  .warning {
    background-color: $warning-dark-color;
  }
  .error {
    background-color: $error-dark-color;
  }
  .success {
    background-color: $success-dark-color;
  }
  .caption {
    color: $error-dark-color;
  }
  .success-text {
    color: $success-dark-color;
  }
  .warning-text {
    color: $warning-dark-color;
  }
}
.express-event {
  background-color: $primary-light-color;
  border: 1px solid $primary-color;
  color: $primary-color;
}

.redo-event {
  background-color: $error-color;
  border: 1px solid $error-dark-color;
  color: $error-dark-color;
}
.adjusted-event {
  background-color: $orange-color;
  border: 1px solid $orange-dark-color;
  color: $orange-dark-color;
}
</style>
