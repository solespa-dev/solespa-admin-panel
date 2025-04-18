<template>
  <StaffPortalProfileHeader />
  <StaffPortalPageBody class="my-4">
    <CHContainer class="pb-2">
      <h3 class="font-weight-semibold">Settings</h3>
    </CHContainer>
    <div class="c-setting-list">
      <CHDialog>
        <template #activator="{ props: activator }">
          <div v-bind="activator" class="c-setting-button" v-ripple>
            <div>Change Password</div>
            <v-icon color="black"> mdi-chevron-right </v-icon>
          </div>
        </template>
        <StaffPortalProfileChangePasswordForm />
      </CHDialog>
      <div
        @click="$router.push('/staff-portal/task-history')"
        class="c-setting-button"
        v-ripple
      >
        <div>Task History</div>
        <v-icon color="black"> mdi-chevron-right </v-icon>
      </div>
      <div
        @click="$router.push('/staff-portal/attendance')"
        v-if="canAccessPage('/staff-portal/attendance')"
        class="c-setting-button"
        v-ripple
      >
        <div>Attendance</div>
        <v-icon color="black"> mdi-chevron-right </v-icon>
      </div>
    </div>
  </StaffPortalPageBody>
  <CHContainer class="py-2">
    <CHButton
      class="w-100"
      color="error"
      @click="handleLogout"
      style="height: 42px; border-radius: 150px"
    >
      Log Out
    </CHButton>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-setting-button {
  display: flex;
  justify-content: space-between;
  padding: 24px 18px;
  margin: 0 18px;
  border-bottom: 1px solid $grey-color;
}
</style>
<script setup lang="ts">
useHead({ title: 'Staff Portal - Profile' });
definePageMeta({ layout: 'staff-portal' });
const accessToken = useCookie('access-token');
const { canAccessPage } = useTempPermission();
const handleLogout = () => {
  accessToken.value = undefined;
  window.location.reload();
};
</script>
