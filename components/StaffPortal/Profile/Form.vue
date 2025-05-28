<template>
  <CHCard>
    <CHForm :ch-key="pKey" class="c-form">
      <v-col cols="12" class="col">
        <CHInputFileUploader v-model="iconKeys" :accept="['image']" />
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

const props = defineProps({ item: Object, fixedFields: [Object, String] });

const user = useUser();
const stack = useStackState();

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

<style lang="scss" scoped>
.c-form {
  background-color: white;
  border-radius: $secondary-border-radius;
  height: 95dvh;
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
