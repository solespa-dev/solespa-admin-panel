<template>
  <div
    :class="[
      'c-staff-task-card-service',
      {
        'white-theme': props.white,
        highlight: props.highlight,
        selected:
          !readonly &&
          selectedTaskId == props.serviceOption?.latestStaffTask?.id,
      },
    ]"
    :style="{ '--minWidth': `${props.minWidth}px` }"
    @click="handleSelect"
    v-ripple="
      !readonly && selectedTaskId != props.serviceOption?.latestStaffTask?.id
    "
  >
    <div>
      <div>
        <div :class="['c-header', { 'align-center': props.hideDetail }]">
          <div class="d-flex gap-8">
            <slot></slot>
            <div>
              <div
                class="font-weight-semibold text-h7 text-sm-h6"
                style="line-height: 120%"
              >
                {{ props.serviceOption?.service?.name }}
              </div>
              <div class="text-body-2" v-if="!props.hideDetail">
                {{ duration }} mins
              </div>
              <div class="mt-1 d-flex align-center gap-8" v-else>
                <v-icon size="14">mdi-account-outline</v-icon>
                <div class="text-body-2">
                  {{ props.serviceOption?.latestStaffTask?.staff?.name ?? '-' }}
                </div>
              </div>
            </div>
          </div>
          <div class="d-flex gap-5">
            <!-- <CoreChip type="error" v-if="props.serviceOption?.staffTask?.[props.taskOverdue ? 'isOverdue' : 'isTouchUpOverdue']">Overdue</CoreChip> -->
            <CoreChip :type="status?.type">{{ status?.value }}</CoreChip>
          </div>
        </div>
      </div>
      <div class="c-body" v-if="!props.hideDetail">
        <OrderDetailBaseInfo
          :label="
            props.forQc && !_isEmpty(props.forQc ? started : start)
              ? 'Started At'
              : 'Est. Start At'
          "
        >
          {{
            noAssigned
              ? '-'
              : dayjs(
                  props.forQc && !_isEmpty(props.forQc ? started : start)
                    ? started
                    : start
                )?.format('DD.MM.YYYY, hh:mm a')
          }}
        </OrderDetailBaseInfo>
        <OrderDetailBaseInfo
          :label="
            props.forQc && !_isEmpty(props.forQc ? ended : end)
              ? 'Ended At'
              : 'Est. End At'
          "
        >
          {{
            noAssigned
              ? '-'
              : dayjs(
                  props.forQc && !_isEmpty(props.forQc ? ended : end)
                    ? ended
                    : end
                )?.format('DD.MM.YYYY, hh:mm a')
          }}
        </OrderDetailBaseInfo>
        <OrderDetailBaseInfo v-if="props.forQc" label="Touch-up At">
          {{ noAssigned ? '-' : dayjs(touchUp)?.format('DD.MM.YYYY, hh:mm a') }}
        </OrderDetailBaseInfo>
        <StaffTaskTag
          :task="props?.serviceOption?.latestStaffTask"
          :orderItem
          class="mt-1"
        />
      </div>
    </div>
    <div class="c-staff" v-if="!props.hideDetail">
      <v-icon size="18">mdi-account-outline</v-icon>
      <div class="subtitle-2">
        {{ props.serviceOption?.latestStaffTask?.staff?.name ?? '-' }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {
  ServiceOptionDTO,
  OrderItemDTO,
  StaffTaskDTO,
} from '@stealzone/shared';

const props = defineProps({
  serviceOption: Object as PropType<ServiceOptionDTO>,
  orderItem: Object as PropType<OrderItemDTO | null>,
  staffTask: Array<StaffTaskDTO>,
  minWidth: { default: 380 },
  highlight: Boolean,
  white: Boolean,
  forQc: Boolean,
  hideDetail: Boolean,
  taskOverdue: Boolean,
  readonly: Boolean,
});

const selectedTaskId = defineModel<number>();

const dayjs = useDayjs();

const start = computed(
  () => props.serviceOption?.latestStaffTask?.estStartedAt
);
const end = computed(() => props.serviceOption?.latestStaffTask?.estEndedAt);
const started = computed(() => props.serviceOption?.latestStaffTask?.startedAt);
const ended = computed(() => props.serviceOption?.latestStaffTask?.completedAt);
const touchUp = computed(
  () => props.serviceOption?.latestStaffTask?.touchedUpAt
);

const duration = computed(() =>
  Math.round(dayjs(end.value).diff(start.value, 'minute', true))
);
const noAssigned = computed(() => {
  return dayjs(start.value).diff(dayjs(end.value)) == 0;
});
const { staffTaskConvertor } = useStatus();
const status = computed(() =>
  staffTaskConvertor(props.serviceOption?.latestStaffTask?.status)
);

const handleSelect = () => {
  if (props.readonly) return;
  selectedTaskId.value = props.serviceOption?.latestStaffTask?.id;
};
</script>

<style lang="scss">
:root {
  --minWidth: 380px;
}
.c-staff-task-card-service {
  background-color: $grey-color;
  border-radius: $primary-border-radius;
  min-width: min(var(--minWidth), 81dvw);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 14px 20px;
  * {
    cursor: pointer;
  }
  @media screen and (min-width: $sm) {
    padding: 16px 24px;
  }
  .c-header {
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }
  .c-body {
    margin: 10px 0;
  }
  .c-staff {
    display: flex;
    gap: 16px;
    background-color: white;
    padding: 4px 14px;
    border-radius: 50px;
    align-items: center;
  }
}
.white-theme {
  background-color: white;
  .c-staff {
    background-color: $grey-color;
  }
}
.highlight {
  color: $primary-color !important;

  .c-staff {
    background-color: $primary-color !important;
    color: white !important;
  }
}

.selected {
  background-color: $primary-color;
  color: white;
  * {
    cursor: unset !important;
  }
  .c-staff {
    color: black;
  }
}
</style>
