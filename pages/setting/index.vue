<template>
  <!-- <template #right-sub-page v-if="!smAndDown">
    <SettingSideBar />
  </template> -->
  <div class="d-flex h-100">
    <SettingSideBar v-if="smAndDown" class="w-100" />
    <CHCard class="c-setting-page mr-4" v-else fluid>
      <div class="c-setting">
        <CHContainer width-free>
          <h2 class="font-weight-semibold">Settings</h2>
        </CHContainer>

        <div class="setting">
          <SettingSectionBranch />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionItemCategory />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionWorkingHour />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionRole />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionPaymentMethod />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionCourier />
          <v-divider class="mt-6 mb-5" />
          <SettingSectionCourierCompany />
        </div>
      </div>
    </CHCard>
    <SettingSideBar v-if="!smAndDown" />
  </div>
</template>

<script lang="ts" setup>
useHead({ title: 'Setting' });

const { smAndDown } = useMediaQuery();

const { pKey } = usePage({ key: 'setting' });
</script>

<style lang="scss">
.c-setting-page {
  height: 100%;
  flex: 1;
  overflow: hidden;
  flex-direction: column;
  .c-setting {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    .setting {
      flex: 1;
      overflow-y: auto;
      padding-bottom: 30px;
    }
  }
}
</style>
