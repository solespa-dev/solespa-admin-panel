<template>
  <CHCard>
    <CHForm :pKey class="c-form" @submit="logout" hFitContent>
      <div class="h-100">
        <!-- <div class="d-flex flex-column align-center mt-6 mb-12">
          <div class="title-1">Change your password</div>
          <div class="body-1 text-center">
            Enter a new password below to change your password
          </div>
        </div> -->
      </div>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.newPassword"
          label="New Password"
          required
          password
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.confirmPassword"
          label="Confirm Password"
          required
          :rules="[
            (v: string) => v == form.newPassword || `Password doesn't match`,
          ]"
          password
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-form {
  background-color: white;
  border-radius: $secondary-border-radius;
}
.c-dropzone {
  display: flex;
  flex-direction: column;
  gap: 10px;
  label {
    min-height: 300px;
    width: 100%;
    border: $primary-border-color 2px dashed;
    border-radius: $primary-border-radius;
    cursor: pointer;
    transition: 0.3s all;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover {
      background-color: rgba($color: #000000, $alpha: 0.05);
    }
    .placeholder {
      color: $grey-color;
      display: flex;
      flex-direction: column;
      gap: 5px;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
<script setup lang="ts">
import type { ChangePasswordDTO } from '@stealzone/shared';
const props = defineProps({ item: Object, fixedFields: [Object, String] });

const { logout } = useAuth();

const pKey = 'staff/change-password';
const { form } = useForm<ChangePasswordDTO & { id?: number }>(
  pKey,
  pKey,
  {},
  {
    preferences: {
      mode: 'update',
      title: 'Change your password',
      titleWithoutPrefix: true,
    },
  }
);
</script>
