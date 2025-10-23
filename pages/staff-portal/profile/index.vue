<template>
  <StaffPortalProfileHeader />
  <StaffPortalPageBody class="my-4">
    <div class="overflow-hidden d-flex flex-column h-100">
      <CHContainer class="pb-2">
        <h3 class="font-weight-semibold">Settings</h3>
      </CHContainer>
      <div class="c-setting-list flex-1 overflow-auto">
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
      <div class="px-4 py-2 d-flex align-center">
        <div
          class="bg-white d-flex w-100 py-3 pr-3 pl-5 rounded-xl align-center"
        >
          <div class="flex-1 text-body-2">
            <div class="d-flex align-center">
              <div style="width: 90px">Check In</div>
              <div>
                <span class="mr-2">:</span>
                {{
                  attendance?.attendedAt
                    ? $dayjs(attendance.attendedAt).format('hh:mm A')
                    : '-'
                }}
              </div>
            </div>
            <div class="d-flex align-center">
              <div style="width: 90px">Check Out</div>
              <div>
                <span class="mr-2">:</span>
                {{
                  attendance?.checkedOutAt
                    ? $dayjs(attendance.checkedOutAt).format('hh:mm A')
                    : '-'
                }}
              </div>
            </div>
          </div>
          <CHDialog
            v-model="attendanceDialog"
            :button="attendance?.attendedAt ? 'Check Out' : 'Check In'"
            v-if="attendance?.checkedOutAt == null"
          >
            <CHCard>
              <CHContainer class="d-flex align-center flex-column">
                <h3 class="font-weight-semibold mb-4">
                  Scan Attendance QR Code
                </h3>

                <CoreQRScanner @detect="handleDetect" />
                {{ devNumber }}
                <CHButton
                  class="mt-6 mb-4"
                  :disabled="!valid"
                  @click="handleCheckInOut"
                  :loading
                >
                  {{ attendance?.attendedAt ? 'Check Out' : 'Check In' }}
                </CHButton>
              </CHContainer>
            </CHCard>
          </CHDialog>
        </div>
      </div>
    </div>
  </StaffPortalPageBody>

  <CHContainer class="py-1">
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
import type { StaffAttendanceDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Profile' });
definePageMeta({ layout: 'staff-portal' });
const accessToken = useCookie('access-token');

const dayjs = useDayjs();

const { canAccessPage } = useTempPermission();
const handleLogout = () => {
  accessToken.value = undefined;
  window.location.reload();
};

// ----------------

const code = ref();
const valid = ref(false);
const attendanceDialog = ref(false);

watch(attendanceDialog, val => {
  if (!val) {
    code.value = '';
    valid.value = false;
  }
});

const { data: attendance, refresh } = useCachedGetFetch<StaffAttendanceDTO>(
  '/staff-attendance/staff-portal/today-attendance'
);

const simpleDecrypt = (encodedText: string, key = 'mySecret') => {
  const decoded = atob(encodedText); // decode from base64
  return [...decoded]
    .map((char, i) =>
      String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
    )
    .join('');
};

const devNumber = ref();

const handleDetect = (text: string) => {
  valid.value =
    _toNumber(simpleDecrypt(text, 'attendance')) >
    _toNumber(dayjs().format('YYYYMMDDHHmmss'));

  devNumber.value =
    _toNumber(simpleDecrypt(text, 'attendance')) -
    _toNumber(dayjs().format('YYYYMMDDHHmmss'));
  code.value = text;
};

const snackbar = useSnackbar();

const loading = ref(false);
const handleCheckInOut = async () => {
  if (loading.value) return;
  loading.value = true;
  if (attendance.value?.attendedAt) {
    await usePostFetch('/staff-attendance/staff-portal/check-out', {
      body: { code: code.value },
      onSuccess: x => {
        attendanceDialog.value = false;
        snackbar.success('Check Out Success');
        refresh();
      },
      onError: x => snackbar.error(x.message),
    });
  } else {
    await usePostFetch('/staff-attendance/staff-portal/check-in', {
      body: { code: code.value },
      onSuccess: x => {
        attendanceDialog.value = false;
        snackbar.success('Check In Success');
        refresh();
      },
      onError: x => snackbar.error(x.message),
    });
  }
  loading.value = false;
};
</script>
