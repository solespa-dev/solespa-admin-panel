<template>
  <div class="w-100 h-100 d-flex justify-center align-center">
    <v-progress-circular indeterminate />
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO } from '@stealzone/shared';

definePageMeta({ layout: 'empty' });

const { accessExpiredAt, permissions } = useAuth();
const lastPath = useCookieState('last-path');

const user = useUser();

await Promise.all([
  useGetFetch<{ exp: number }>('/authentication/verify', {
    onSuccess: res => {
      accessExpiredAt.value = res.exp;
    },
  }),

  useGetFetch<StaffDTO>(`/staff/user-info`, {
    onSuccess: x => {
      user.value = {
        ...(x ?? {}),
        role: x?.role ?? {
          adminAccessPermissionValue: [],
          staffAccessPermissionValue: [],
        },
      };

      if (user.value.role) {
        const adminAccessPermission = user.value?.role?.adminAccessPermission;
        if (adminAccessPermission)
          user.value.role.adminAccessPermissionValue = (
            adminAccessPermission ?? []
          ).map(
            x =>
              _pick(
                adminAccessPermissionOptions.find(y => y.id === x),
                ['id', 'path', 'param']
              ) as { path: string; param: any }
          );
        const staffAccessPermission = user.value?.role?.staffAccessPermission;

        if (staffAccessPermission)
          user.value.role.staffAccessPermissionValue = (
            staffAccessPermission ?? []
          ).map(
            x =>
              _pick(
                staffAccessPermissionOptions.find(y => y.id === x),
                ['path', 'param']
              ) as { path: string; param: any }
          );
      }
    },
  }),
]);

navigateTo(lastPath.value || '/');
</script>

<style lang="scss" scoped></style>
