<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content @success="logout">
      <v-col cols="12">
        <CHInputText
          v-model="form.newPassword"
          label="New Password"
          required
          password
        />
      </v-col>
      <v-col cols="12">
        <CHInputText
          v-model="form.confirmPassword"
          label="Confirm Password"
          required
          password
          :rules="[
            (v: any) => v == form.newPassword || `Password doesn't match`,
          ]"
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ChangePasswordDTO } from '@stealzone/shared';

const { logout } = useAuth();

const pKey = 'staff/profile';
const { form } = useForm<ChangePasswordDTO & { id?: number }>({
  key: pKey,
  url: pKey,
  mode: 'update',
  appearance: { header: { title: 'Your Password' } },
});
</script>
