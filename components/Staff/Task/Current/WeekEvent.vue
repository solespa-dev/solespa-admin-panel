<template>
  <CHDialog width="1000">
    <template #activator="{ props: activator }">
      <div
        v-bind="activator"
        :class="[
          'event',
          {
            'event-active': selected,
            'express-event': event?.isExpress,
            'redo-event': event?.isRedoTask,
            'adjusted-event': event?.orderItem?.isDateAdjusted,
          },
        ]"
        v-if="event?.startP !== null"
        :style="{
          top: `${event?.startP * 100}%`,
          height: `${(event?.endP - event?.startP) * 100}%`,
        }"
      >
        <div class="c-event-content">
          <div class="header">
            <div class="d-flex justify-space-between">
              <div class="font-weight-semibold text-body-2">
                #{{ event?.orderItem?.order?.no }} -
                {{ event?.orderItem?.no }}
              </div>
            </div>
            <div v-if="duration >= 15" class="text-body-2">
              {{ event?.serviceOption?.service?.name }}
            </div>
          </div>

          <div class="footer text-body-2">
            <div :class="['status', status.type]"></div>
            {{ duration }} mins
          </div>
        </div>
      </div>
    </template>
    <StaffTaskCard :staffTaskId="event?.id" />
  </CHDialog>
</template>

<script setup lang="ts">
import type { CalendarEvent } from '@chui/shared';
import type { StaffDTO } from '@stealzone/shared';

const props = defineProps({
  event: Object as PropType<CalendarEvent>,
  selected: Boolean,
  staffOptions: Array as PropType<StaffDTO[]>,
});
const dayjs = useDayjs();
const duration = computed(() => {
  return dayjs(props.event?.end).diff(props.event?.start, 'minute', true);
});

const { staffTaskConvertor } = useStatus();

const status = computed(() => staffTaskConvertor(props.event?.status));
</script>

<style lang="scss" scoped>
.event {
  position: absolute;
  width: 100%;
  border-radius: $secondary-border-radius;
  border: 1px solid $grey-dark-color;
  background-color: $grey-color;
  padding: 10px 12px;
  @extend .subtitle-2;
  cursor: pointer;
  overflow: hidden;
  .c-event-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    .header {
      .title-3 {
        line-height: 110%;
      }
    }
    .status {
      min-width: 15px;
      max-width: 15px;
      min-height: 15px;
      max-height: 15px;
      border-radius: 150%;
      margin-bottom: 2px;
      border: 1px solid white;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      line-height: 100%;
      @extend .body-1;
    }
  }
}
.event-active {
  border: 1px solid $primary-light-color !important;
  background-color: $primary-color !important;
  * {
    color: white !important;
  }
}
.express-event {
  background-color: $primary-light-color;
  border-color: $primary-color;
  color: $primary-color;
}
.redo-event {
  background-color: $error-color;
  border-color: $error-dark-color;
  color: $error-dark-color;
}
.adjusted-event {
  background-color: $orange-color;
  border-color: $orange-dark-color;
  color: $orange-dark-color;
}
</style>
