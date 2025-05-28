<template>
  <div
    class="c-order-bar gap-8"
    v-ripple
    @click.once="$router.push(`/order/${props?.task?.orderItem?.order?.id}`)"
  >
    <div class="prepend w-100">
      <div class="d-flex gap-15 align-center w-100">
        <div class="status"></div>
        <div
          class="d-flex align-center justify-space-between w-100 flex-wrap"
          style="gap: 0 10px"
        >
          <div class="body-1">
            #{{ props?.task?.orderItem?.order?.no }} -
            {{ props?.task?.orderItem?.no }}
          </div>
          <div class="body-2">
            {{ $dayjs(props?.task?.estStartedAt).format('hh:mm') }} -
            {{ $dayjs(props?.task?.estEndedAt).format('hh:mm a') }}
          </div>
        </div>
      </div>
    </div>
    <div class="d-flex align-center justify-end" style="gap: 2px 10px">
      <div class="title-4 c-timer">{{ timer }}</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-order-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  border-radius: 20px;
  padding: 8px 16px;
  cursor: pointer;
  .prepend {
    display: flex;
    gap: 0 10px;
    align-items: center;
    .status {
      border-radius: 50%;
      min-width: 16px;
      min-height: 16px;
      background-color: $warning-dark-color;
      transition: background-color 0.3s;
    }
  }
  .body-1,
  .body-2 {
    white-space: nowrap;
  }
  .c-timer {
    min-width: 100px;
    background-color: $primary-light-color;
    color: $primary-color;
    border-radius: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2px 4px;
  }
}
</style>
<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({ task: Object as PropType<StaffTaskDTO> });

const dayjs = useDayjs();

const toReadable = (minutes: number) => {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = minutes % 60;
  const day = Math.floor(minutes / (60 * 24));
  return `${day > 0 ? `${day} d ` : ''}${hour > 0 ? `${hour} h ` : ''}${minute > 0 ? `${minute} m ` : ''}`;
};

const timer = ref(toReadable(dayjs().diff(props.task?.startedAt, 'minutes')));
const interval = ref();

const countdown = () => {
  timer.value = toReadable(dayjs().diff(props.task?.startedAt, 'minutes'));
};

onBeforeMount(() => {
  interval.value = setInterval(countdown, 1000);
});

onBeforeUnmount(() => {
  clearInterval(interval.value);
});
</script>
