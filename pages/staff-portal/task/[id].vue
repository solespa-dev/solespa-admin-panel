<template>
  <div class="c-header">
    <CHContainer
      class="d-flex justify-space-between w-100 align-center pl-2 mb-4 py-0"
    >
      <div class="d-flex align-center gap-10">
        <v-btn
          icon="mdi-chevron-left"
          size="32"
          flat
          color="primary"
          @click="$router.back()"
        >
          <v-icon size="24">mdi-chevron-left</v-icon>
        </v-btn>
        <div class="title-2 header-text">{{ title }}</div>
      </div>
      <CHDialog v-model="openRackManager">
        <template #activator="{ props: activator }">
          <v-btn v-bind="activator" icon flat color="primary" variant="text">
            <Icon
              name="material-symbols:shelves-outline-rounded"
              class="text-white"
              size="24"
            ></Icon>
          </v-btn>
        </template>
        <StaffPortalRackManager :orderItem="data?.orderItem" />
      </CHDialog>
    </CHContainer>
    <CHContainer
      class="d-flex justify-space-between w-100 header-text mb-1 py-0"
    >
      <div class="subtitle-1">Express:</div>
      <CoreIndicatorBoolean :value="data?.orderItem?.isExpress" />
    </CHContainer>
    <CHContainer
      class="d-flex justify-space-between w-100 mb-1 py-0"
      width-free
    >
      <OrderDetailItemRemark
        class="action-bar w-100 mt-1"
        :orderItemId="data?.orderItem?.id"
        :orderId="data?.orderItem?.order?.id"
        default-keep
        white
      />
    </CHContainer>
  </div>
  <CHContainer class="py-0">
    <v-btn
      class="text-capitalize"
      @click="expandService = !expandService"
      size="small"
      rounded="xl"
      color="primary"
      flat
    >
      <div class="d-flex gap-5 align-center">
        Show other services
        <Icon
          :class="['arrow', { 'rotate-180': expandService }]"
          name="material-symbols:keyboard-arrow-down-rounded"
        ></Icon>
      </div>
    </v-btn>
  </CHContainer>

  <div :class="['c-service ', { 'expand-service': expandService }]">
    <CHContainer class="service mt-2 py-0 w-100" width-free>
      <StaffTaskCardService
        v-for="serviceOption in serviceOption"
        :serviceOption
        :orderItem="data?.orderItem"
        white
        taskOverdue
        readonly
      />
    </CHContainer>
  </div>

  <StaffPortalPageBody>
    <CHContainer class="h-100 py-0">
      <StaffTaskCardInfo
        :serviceOption="focusedServiceOption"
        :orderItem="data?.orderItem"
        for-task
        class="pt-5"
        @to-rack="openRackManager = true"
      />
    </CHContainer>
  </StaffPortalPageBody>
</template>

<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Task' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();

const focusTaskId = computed(() => _toNumber(route.params?.id));

const reg = useRefreshState('staff-task');
const { data, refresh } = await useCachedGetFetch<StaffTaskDTO>(
  `/staff-task/one/${focusTaskId.value}`,
  { watch: [reg.state] }
);

const expandService = ref(false);

const serviceOption = computed(() => {
  return _orderBy(
    (data.value?.orderItem?.serviceOption ?? []).map(x => ({
      ...x,
      latestStaffTask: _maxBy(
        data.value?.orderItem?.staffTask?.filter(
          y => y.serviceOption.id == x.id
        ),
        y => y.version
      ),
    })),
    x => x.latestStaffTask?.estStartedAt
  );
});

const focusedServiceOption = computed(() =>
  serviceOption.value?.find(x => x.latestStaffTask?.id == focusTaskId.value)
);

const title = computed(() => {
  const order = data.value?.orderItem?.order;
  return `#${order?.no} - ${data.value?.orderItem?.no} ${data.value?.orderItem?.itemCategory?.name}`;
});

const openRackManager = ref(false);
</script>

<style lang="scss" scoped>
.c-header {
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 10px 10px;
  .header-text {
    color: white !important;
  }
}

.c-service {
  width: 100%;
  overflow-x: scroll;
  overflow-y: hidden;
  height: fit-content;
  margin-bottom: 15px;
  transition: max-height 0.3s ease-in-out;
  max-height: 0;
  .service {
    display: flex;
    gap: 16px;
    width: fit-content;
    height: fit-content;
  }
}

.arrow {
  transition: transform 0.3s ease-in-out;
}
.rotate-180 {
  transform: rotate(180deg);
}
.expand-service {
  max-height: 100vh;
}
</style>
