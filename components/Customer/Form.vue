<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex align-center gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`customer/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />

          <CHDialog :disabled="form?.isMember" v-if="!hideMembership">
            <template #activator="{ props: activator }">
              <CHInputSwitch
                :model-value="form.isMember"
                v-bind="activator"
                label="Membership"
                hide-details
                density="compact"
              />
            </template>
            <CHCardConfirmation
              title="Add Customer as Member"
              @confirm="handleConfirm(form)"
            >
              <div class="text-justify">
                Are you sure you want to add this customer as member?
                <b> This action cannot be undone</b>.
              </div>
            </CHCardConfirmation>
          </CHDialog>
        </div>
      </template>

      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Customer Name" required />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <div class="d-flex gap-8">
          <!-- <CHInputAutocomplete
            v-model="form.person.countryCode"
            :rules="[checkPhoneExist]"
            :useOptions="countryCodeOptions"
            label="Code"
            style="max-width: 120px"
          />
          <CHInputText
            v-model="form.person.phone"
            number
            :rules="[checkPhoneExist]"
            :errorMassage="phoneErrorMessage"
            label="Phone"
          /> -->

          <CHInputPhone
            v-model:country-code="form.person.countryCode"
            v-model:phone="form.person.phone"
          />
        </div>
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputText
          v-model="form.person.email"
          label="Email"
          email
          required
          :rules="[checkEmailExist]"
          :errorMassage="emailErrorMessage"
        />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputDatePicker v-model="form.person.dob" label="Date of Birth" />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputSelect
          v-model="form.person.gender"
          label="Gender"
          :options="genderOptions"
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
import type { CustomerDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<CustomerDTO | null>,
  fixedFields: [Object, String],
  handleSubmit: Function,
  allowDelete: Boolean,
  hideMembership: Boolean,
});

const stack = useStackState();

const pKey = `form-customer-page`;
const { form, setForm, reset, isUpdate } = useForm<CustomerDTO>({
  key: pKey,
  url: 'customer',
  defaultValue: { person: { address: {} } },
  appearance: { header: { title: 'Customer' } },
});

const emits = defineEmits(['delete']);

const phoneErrorMessage = ref<string | undefined>();
const emailErrorMessage = ref<string | undefined>();

const checkPhoneExist = _debounce(async v => {
  const data = await useGetFetch(
    `/customer/check-phone-exist/${v}/${props.item?.id}`
  );
  if (data == 'true')
    phoneErrorMessage.value = 'The phone number already exists.';
  else phoneErrorMessage.value = undefined;
}, 600);

const checkEmailExist = _debounce(async v => {
  const data = await useGetFetch(
    `/customer/check-email-exist/${v}/${props.item?.id}`
  );
  if (data == 'true') emailErrorMessage.value = 'The email already exists.';
  else emailErrorMessage.value = undefined;
}, 600);

const handleConfirm = async form => {
  form.isMember = true;
  form.isNewMember = true;
  stack.pop();
};

watch(
  () => props.item,
  x => {
    console.log(x);
    if (x?.id) setForm(x);
    else reset();
  },
  { immediate: true, deep: true }
);

const snackbar = useSnackbar();
// const handleSubmit = async (model, func, func2, reset) => {
//   if (phoneErrorMessage.value != null || emailErrorMessage.value != null) {
//     snackbar.value = {
//       message: 'The phone number or email already exists.',
//       status: 'error',
//     };
//     return;
//   }
//   if (props.handleSubmit) {
//     props.handleSubmit(model, func, func2, reset);
//     return;
//   }
//   const res = await func2(await func());
//   if (res?.status?.value == 'error') return;
//   popActiveQueue('dialog');
// };
</script>
