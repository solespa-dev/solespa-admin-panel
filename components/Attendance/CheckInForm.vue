<template>
  <CHCard>
    <CHForm :pKey h-fit-content @error="handleError" @success="handleSuccess">
      <v-col cols="12" class="col">
        <CHInputText v-model="form.email" label="Email" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.password"
          label="Password"
          required
          password
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { CheckInDTO } from '@stealzone/shared';

const props = defineProps({ item: Object, fixedFields: [Object, String] });
const snackbar = useSnackbar();
const loading = ref(false);

const stack = useStackState();

const pKey = 'staff-attendance/sign';
const { form, setForm, reset, isUpdate } = useForm<CheckInDTO>(
  pKey,
  pKey,
  {},
  { preferences: { title: 'Check In' } }
);

// const handleSubmit = async (model, func, func2, reset) => {
//   loading.value = true;
//   const res = await func();
//   if (res?.status?.value == 'error') {
//     loading.value = false;
//     return;
//   }
//   snackbar.success('Your attendance has been taken!');
//   loading.value = false;
//   nextTick(() => reset());
//   stack.pop();
// };

const handleSuccess = () => {
  // snackbar.success('Your attendance has been taken!');
  // loading.value = false;
  // nextTick(() => reset());
  // stack.pop();
};

const handleError = () => {
  loading.value = false;
  return;
};
</script>
