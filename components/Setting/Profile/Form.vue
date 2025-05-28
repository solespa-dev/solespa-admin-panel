<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputFileUploader v-model="iconKeys" />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.person.phone"
          label="Phone"
          required
          number
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.person.email" label="Email" required email />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputDatePicker
          v-model="form.person.dob"
          label="Date of Birth"
          required
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.person.address.shortAddress"
          label="Address"
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { StaffDTO } from '@stealzone/shared';

const user = useUser();

const pKey = 'staff/profile';
const { form, setForm } = useForm<StaffDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { person: { address: {} } },
  appearance: { header: { title: 'Profile' } },
});

const iconKeys = computed({
  get: () => (form.value.iconKey ? [form.value.iconKey] : []),
  set: (x: string[]) => {
    if (!_isEmpty(x)) form.value.iconKey = x[0];
    else form.value.iconKey = null;
  },
});

watch(
  user,
  x => {
    if (x) setForm(x);
  },
  { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped></style>
