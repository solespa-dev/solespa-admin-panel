<template>
  <div class="c-tab-list">
    <DashboardTabItem
      @focus="handleFocus(0)"
      color="#F5B1B0"
      title="Pending Items"
      v-ripple
      @click="value = 0"
      :active="value == 0"
      class="cursor-pointer"
    >
      <template #icon>
        <CoreIconItemPending />
      </template>
      <template #number>{{
        _parseInt(totalPending.data?.value ?? '0')
      }}</template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(1)"
      color="#F5EBB0"
      title="Task in Progress"
      v-ripple
      @click="value = 1"
      :active="value == 1"
      class="cursor-pointer"
    >
      <template #icon>
        <CoreIconItemInProgress />
      </template>
      <template #number>{{
        _parseInt(totalProgress.data?.value ?? '0')
      }}</template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(2)"
      color="#CFDDFF"
      title="Item Ready For QC"
      v-ripple
      @click="value = 2"
      :active="value == 2"
      class="cursor-pointer"
    >
      <template #icon>
        <CoreIconItemReadyToQC />
      </template>
      <template #number>{{
        _parseInt(totalReadyToQc.data?.value ?? '0')
      }}</template>
    </DashboardTabItem>
    <DashboardTabItem
      @focus="handleFocus(3)"
      color="rgb(199, 230, 171)"
      title="Pending Collection"
      @click="value = 3"
      :active="value == 3"
      class="cursor-pointer"
    >
      <template #icon>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 2.66699H28.6667V15.3337H26V5.33366H23.3333V12.8243L19.3333 10.8243L15.3333 12.8243V5.33366H12.6667V12.667H10V2.66699ZM18 5.33366V8.50966L19.3333 7.84299L20.6667 8.50966V5.33366H18ZM11.2467 17.667C11.0277 17.6664 10.8109 17.709 10.6084 17.7923C10.4059 17.8755 10.2218 17.9979 10.0667 18.1523L7.33333 20.8857V26.0003H14.836L22.5733 24.067L27.2827 22.0563C27.4431 21.9696 27.5658 21.8268 27.6274 21.6551C27.6889 21.4835 27.685 21.2952 27.6162 21.1263C27.5475 20.9575 27.4188 20.8199 27.2549 20.7401C27.091 20.6602 26.9033 20.6437 26.728 20.6937L26.7013 20.7003L18.152 22.667H13.3333V20.0003H17.5C17.8094 20.0003 18.1062 19.8774 18.325 19.6586C18.5438 19.4398 18.6667 19.1431 18.6667 18.8337C18.6667 18.5242 18.5438 18.2275 18.325 18.0087C18.1062 17.7899 17.8094 17.667 17.5 17.667H11.2467ZM21.316 19.203L26.052 18.1137C26.5564 17.981 27.0845 17.9658 27.5957 18.069C28.107 18.1723 28.5878 18.3913 29.0012 18.7093C29.4146 19.0273 29.7496 19.4358 29.9805 19.9034C30.2114 20.3711 30.3321 20.8854 30.3333 21.407C30.3328 22.0401 30.1562 22.6606 29.8232 23.1991C29.4903 23.7376 29.0141 24.1729 28.448 24.4563L28.412 24.475L23.4253 26.6017L15.164 28.667H0V19.0003H5.448L8.184 16.2643C8.58712 15.8626 9.06542 15.5442 9.59161 15.3273C10.1178 15.1104 10.6815 14.9993 11.2507 15.0003H17.5C18.0346 15.0003 18.5633 15.112 19.0521 15.3284C19.5409 15.5448 19.9791 15.861 20.3385 16.2568C20.6978 16.6526 20.9705 17.1191 21.1388 17.6265C21.3071 18.1339 21.3675 18.6709 21.316 19.203ZM4.66667 21.667H2.66667V26.0003H4.66667V21.667Z"
            fill="white"
          />
        </svg>
      </template>
      <template #number>{{
        _parseInt(totalPendingCollection.data?.value ?? '0')
      }}</template>
    </DashboardTabItem>
    <DashboardTabItem color="#E5C4F1" title="Monthly Order/Item">
      <template #icon>
        <svg
          width="32"
          height="32"
          viewBox="0 0 31 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M18.4062 3.75C18.4062 3.65054 18.3721 3.55516 18.3116 3.48484C18.251 3.41451 18.1689 3.375 18.0833 3.375H9.04159C8.09951 3.375 7.19603 3.8096 6.52988 4.58318C5.86374 5.35677 5.4895 6.40598 5.4895 7.5V28.5C5.4895 29.594 5.86374 30.6432 6.52988 31.4168C7.19603 32.1904 8.09951 32.625 9.04159 32.625H21.9583C22.9003 32.625 23.8038 32.1904 24.47 31.4168C25.1361 30.6432 25.5103 29.594 25.5103 28.5V13.7205C25.5103 13.621 25.4763 13.5257 25.4158 13.4553C25.3552 13.385 25.2731 13.3455 25.1874 13.3455H19.3749C19.118 13.3455 18.8716 13.227 18.6899 13.016C18.5082 12.805 18.4062 12.5189 18.4062 12.2205V3.75ZM19.3749 18.375C19.6318 18.375 19.8783 18.4935 20.0599 18.7045C20.2416 18.9155 20.3437 19.2016 20.3437 19.5C20.3437 19.7984 20.2416 20.0845 20.0599 20.2955C19.8783 20.5065 19.6318 20.625 19.3749 20.625H11.6249C11.368 20.625 11.1216 20.5065 10.9399 20.2955C10.7582 20.0845 10.6562 19.7984 10.6562 19.5C10.6562 19.2016 10.7582 18.9155 10.9399 18.7045C11.1216 18.4935 11.368 18.375 11.6249 18.375H19.3749ZM19.3749 24.375C19.6318 24.375 19.8783 24.4935 20.0599 24.7045C20.2416 24.9155 20.3437 25.2016 20.3437 25.5C20.3437 25.7984 20.2416 26.0845 20.0599 26.2955C19.8783 26.5065 19.6318 26.625 19.3749 26.625H11.6249C11.368 26.625 11.1216 26.5065 10.9399 26.2955C10.7582 26.0845 10.6562 25.7984 10.6562 25.5C10.6562 25.2016 10.7582 24.9155 10.9399 24.7045C11.1216 24.4935 11.368 24.375 11.6249 24.375H19.3749Z"
            fill="white"
          />
          <path
            d="M20.3438 4.23606C20.3438 3.96006 20.593 3.78456 20.7778 3.95706C20.934 4.10406 21.0748 4.27506 21.195 4.47006L25.0868 10.7656C25.1746 10.9096 25.079 11.0956 24.9266 11.0956H20.6667C20.581 11.0956 20.4989 11.056 20.4383 10.9857C20.3778 10.9154 20.3438 10.82 20.3438 10.7206V4.23606Z"
            fill="white"
          />
        </svg>
      </template>
      <template #number>{{ orderPair?.order }}/{{ orderPair?.pair }}</template>
    </DashboardTabItem>
  </div>
</template>
<style lang="scss" scoped>
.c-tab-list {
  display: flex;
  gap: 1.5dvh;
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
  margin-top: 12px;
  height: 120px;
  @media screen and (min-width: $sm) {
    flex-direction: column;
    overflow-x: unset;
    padding: 0 15px;
    padding-right: 0;
    margin-top: 24px;
    height: unset;
  }
}
</style>
<script lang="ts" setup>
const value = defineModel('modelValue', { default: 0 });

const branch = useCookieState('branch');
const orderReg = useRefreshState('order');
const { data: orderPair } = useCachedGetFetch(
  () => `/order/order-pair/${branch.value?.id}`,
  { watch: [orderReg.state] }
);

const reg = useRefreshState('order-item');
const totalPending = useCachedGetFetch(() => `order-item/pending/count`, {
  watch: [reg.state],
});

const totalProgress = useCachedGetFetch(() => `staff-task/in-progress/count`, {
  watch: [reg.state],
});

const totalReadyToQc = useCachedGetFetch(() => `order-item/ready-to-qc`, {
  query: { count: true },
  watch: [reg.state],
});

const totalPendingCollection = useCachedGetFetch(
  () => `order/pending-collection/count`,
  { watch: [reg.state] }
);

const handleFocus = _debounce(x => (value.value = x), 300);
</script>
