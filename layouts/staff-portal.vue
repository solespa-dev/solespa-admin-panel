<template>
  <v-layout :class="['c-layout-phone', { 'c-layout-dense': dense }]">
    <CHDialog>
      <template #activator="{ props: activator }">
        <v-fab
          v-bind="showFab ? activator : undefined"
          color="primary"
          icon
          location="bottom start"
          size="64"
          app
          appear
          :style="{
            bottom: '80px',
            left: showFab
              ? 0
              : (onholdPhoneTotal ?? 0) > 0
                ? '-50px'
                : '-100px',
          }"
          @click="showFab = true"
        >
          <v-badge
            :content="onholdPhoneTotal ?? 0"
            color="error"
            offset-y="-10"
            offset-x="-10"
          >
            <Icon
              name="material-symbols:android-camera-outline"
              size="32"
            ></Icon>
          </v-badge>
        </v-fab>
      </template>
      <StaffPortalOnHoldPhotoPendingList />
    </CHDialog>

    <div class="c-main">
      <div class="main">
        <slot></slot>
      </div>
      <v-bottom-navigation
        bg-color="primary"
        class="bottom-bar-phone"
        height="72"
        grow
      >
        <v-btn
          to="/staff-portal/dashboard"
          v-if="canAccessPage('/staff-portal/dashboard')"
        >
          <Icon name="material-symbols:house-rounded" size="22"></Icon>
        </v-btn>

        <v-btn
          to="/staff-portal/task"
          v-if="canAccessPage('/staff-portal/task')"
        >
          <Icon
            name="material-symbols:assignment-outline-rounded"
            size="22"
          ></Icon>
        </v-btn>

        <v-btn
          to="/staff-portal/order-planner"
          v-if="canAccessPage('/staff-portal/order-planner')"
        >
          <Icon
            name="material-symbols:table-chart-view-outline-rounded"
            size="22"
          ></Icon>
        </v-btn>

        <v-btn to="/staff-portal/qc" v-if="isQCMaster">
          <v-badge
            color="error"
            :content="data ?? undefined"
            offset-y="-5"
            offset-x="-5"
          >
            <Icon
              name="material-symbols:list-alt-check-outline-rounded"
              size="22"
            ></Icon>
          </v-badge>
        </v-btn>

        <v-btn
          to="/staff-portal/profile"
          v-if="canAccessPage('/staff-portal/profile')"
        >
          <Icon name="material-symbols:person-outline-rounded" size="22"></Icon>
        </v-btn>
      </v-bottom-navigation>
    </div>
  </v-layout>
</template>

<script setup lang="ts">
import { Chart as ChartJS, registerables } from 'chart.js';
ChartJS.register(...registerables);
const dense = ref(true);

useSharedState(true);

const showFab = ref(false);
watch(showFab, () => {
  if (showFab.value) setTimeout(() => (showFab.value = false), 2000);
});

const { canAccessPage } = useTempPermission();
const user = useUser();
const isQCMaster = computed(() => user.value?.role.isQCMaster);

usePromotionPoint();

const oiReg = useRefreshState('order-item');
const { data: totalQcByStaff } = useCachedGetFetch<number>(
  () => `order-item/total-ready-to-qc/staff-portal`,
  { watch: [oiReg.state] }
);

const { data } = useCachedGetFetch<number>(
  'ready-to-qc-count',
  () => `order-item/ready-to-qc`,
  { query: { count: true }, watch: [oiReg.state] }
);

const reg = useRefreshState('on-hold');

const { data: onholdPhoneTotal } = useCachedGetFetch<number>(
  '/on-hold/pending-photo-total',
  () => `/on-hold/pending-photo`,
  {
    watch: [reg.state],
    query: {
      count: true,
      filter: { orderItem: { order: { branch: { id: 1 } } } },
    },
  }
);
</script>

<style lang="scss">
body {
  background-color: $grey-color;
}
.c-layout-phone {
  position: relative;
  &::after {
    content: '';
    width: 100%;
    height: 200px;
    position: absolute;
    background-color: $primary-color;
    z-index: -1;
  }
  .v-application {
    background-color: unset !important;
    .v-application__wrap {
      min-height: calc(100dvh - var(--v-layout-top));
      max-height: calc(100dvh - var(--v-layout-top));
      padding-left: 0;
    }
  }
  .c-main {
    height: 100svh;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    .main {
      height: 100%;
      padding-bottom: 96px;
    }
  }
}
.bottom-bar-phone {
  // border-top-left-radius: $primary-border-radius !important;
  border-radius: $primary-border-radius !important;
  margin: 10px;
  width: calc(100% - 20px) !important;
  overflow-x: auto;
}
*::-webkit-scrollbar {
  width: 0 !important;
}
</style>
