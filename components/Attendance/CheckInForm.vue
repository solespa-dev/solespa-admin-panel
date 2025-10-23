<template>
  <CHCard>
    <CHContainer class="d-flex justify-center">
      <QRCode
        :code="() => code"
        hide-actions
        name="Scan to check in/check out"
      ></QRCode>
    </CHContainer>
    <!-- <CHForm
      :ch-key="pKey"
      h-fit-content
      @error="handleError"
      @success="handleSuccess"
    >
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
    </CHForm> -->
  </CHCard>
</template>
<script setup lang="ts">
import type { CheckInDTO } from '@stealzone/shared';

const props = defineProps({ item: Object, fixedFields: [Object, String] });
const snackbar = useSnackbar();
const loading = ref(false);

const stack = useStackState();

const dayjs = useDayjs();

const code = ref(dayjs().format('YYYYMMDDHHmmss'));

const intervalId = ref();

const simpleEncrypt = (text: string, key = 'mySecret') => {
  const encoded = [...text]
    .map((char, i) =>
      String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
    )
    .join('');
  return btoa(encoded);
};

onMounted(() => {
  intervalId.value = setInterval(() => {
    code.value = simpleEncrypt(
      dayjs().add(1, 'second').format('YYYYMMDDHHmmss'),
      'attendance'
    );
  }, 500);
});

onUnmounted(() => clearInterval(intervalId.value));

const pKey = 'staff-attendance/sign';
const { form } = useForm<CheckInDTO>({
  key: pKey,
  url: pKey,
  appearance: { header: { title: 'Check In' } },
});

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
