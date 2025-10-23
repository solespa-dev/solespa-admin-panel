<template>
  <CHCard class="h-100" style="overflow: auto">
    <div class="d-flex justify-space-between align-center my-8">
      <div style="width: 200px">
        <v-btn
          flat
          class="ml-6 text-capitalize"
          rounded-lg
          @click="handleBack"
          variant="text"
        >
          <v-icon size="24">mdi-chevron-left</v-icon>
          <b v-if="!props.isMobile">Back</b>
        </v-btn>
      </div>
      <div class="title-1 w-100 justify-center d-flex">
        {{ form?.id ? 'Update' : 'New' }} Customer
      </div>
      <div style="width: 200px"></div>
    </div>

    <v-form @submit.prevent="handlePopupConfirmation" ref="formRef">
      <CHContainer class="d-flex flex-column pb-4 flex-1">
        <v-row dense>
          <v-col cols="12">
            <CHInputText
              class="mb-2"
              v-model="form.name"
              label="Name"
              density="comfortable"
              required
            />
          </v-col>
          <v-col cols="12" md="6">
            <CHInputPhone
              class="mb-2"
              v-model:phone="phone"
              v-model:country-code="countryCode"
              placeholder="Phone Number"
              density="comfortable"
              required
              :error-messages="phoneErrorMessage"
            />
          </v-col>
          <v-col cols="12" md="6">
            <CHInputText
              class="mb-2"
              v-model="form.person.email"
              label="Email"
              email
              density="comfortable"
              required
              :error-messages="emailErrorMessage"
            />
          </v-col>
          <v-col cols="12" md="6">
            <CHInputDatePicker
              class="mb-2"
              v-model="form.person.dob"
              label="Date of Birth"
              density="comfortable"
              required
            />
          </v-col>
          <v-col cols="12" md="6">
            <CHInputSelect
              class="mb-2"
              v-model="form.person.gender"
              :options="genderOptions"
              label="Gender"
              :return-object="false"
              density="comfortable"
              required
            />
          </v-col>
          <v-col cols="12">
            <CHInputText
              class="mb-2"
              v-model="form.person.address.shortAddress"
              label="Address"
              hide-details
              density="comfortable"
            />
          </v-col>
          <v-col cols="12">
            <v-divider class="mt-4 mb-5"></v-divider>
          </v-col>
          <v-col cols="12" sm="6">
            <div class="d-flex justify-space-between flex-wrap gap-10">
              <div>
                <div class="text-body-2 font-weight-semibold my-1 ml-4">
                  Membership
                </div>
                <div
                  class="d-flex align-center gap-10"
                  style="width: fit-content"
                >
                  <v-checkbox-btn
                    class="ml-5"
                    color="primary"
                    v-model="isMember"
                    :disabled="disabledMembership"
                  >
                    <template #label>
                      <div style="color: black; opacity: 1 !important">
                        I would like to join member.
                      </div>
                    </template>
                  </v-checkbox-btn>
                </div>
              </div>
            </div>
          </v-col>
          <v-col cols="12" sm="6" class="d-flex align-end justify-end">
            <CHButton
              v-bind="props"
              style="height: 60px; min-width: 200px; border-radius: 150px"
              submit
            >
              Save
            </CHButton>
          </v-col>
        </v-row>
      </CHContainer>
    </v-form>
    <CHDialog v-model="confirmationDialog">
      <CHCard>
        <CHContainer class="pt-5 pb-6">
          <h3 class="font-weight-semibold mb-5">
            Please confirm your phone number and email
          </h3>
          <div class="d-flex gap-10 text-body-1 mb-3">
            <div style="min-width: 120px" class="text-disabled">Phone:</div>
            <div>{{ form.person.fullPhone }}</div>
          </div>
          <div class="d-flex gap-10 text-body-1 mb-3">
            <div style="min-width: 120px" class="text-disabled">Email:</div>
            <div>{{ form.person.email }}</div>
          </div>
          <CHButton
            class="w-100 mt-3"
            :disabled="confirmationTimer > 0"
            @click="handleSubmit"
          >
            {{ confirmationTimer > 0 ? confirmationTimer : 'Confirm' }}
          </CHButton>
        </CHContainer>
      </CHCard>
    </CHDialog>
  </CHCard>
</template>

<script setup lang="ts">
import type { CustomerDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object,
  fixedFields: [Object, String],
  handleSubmit: Function,
  allowDelete: Boolean,
  hideMembership: Boolean,
  isMobile: Boolean,
});
const emits = defineEmits(['back', 'done']);

const formRef = ref<{
  validate: () => Promise<{
    valid: boolean;
    errors: { errorMessages: string[] }[];
  }>;
} | null>(null);

const pKey = 'customer';
const { form, setForm, reset, isUpdate } = useForm<CustomerDTO>({
  key: pKey,
  url: pKey,
  defaultValue: {
    active: true,
    person: { address: {}, countryCode: '+60' },
    createdAt: undefined,
  },
  appearance: { header: { title: 'Customer' } },
});

const handleBack = () => emits('back');

const existsPhone = ref<boolean>(false);
const existsEmail = ref<boolean>(false);

const countryCode = computed({
  get: () => form.value.person.countryCode?.replace('+', ''),
  set: x => (form.value.person.countryCode = `+${x}`),
});

watch(
  () => props.item,
  x => {
    if (x) setForm(x);
    else reset();
  },
  { immediate: true }
);

const phone = computed({
  get: () => {
    if (!form.value.person.phone) return;

    const _phone = form.value.person.phone;

    if (form.value.person.countryCode != '+60') return _phone;

    if (_phone.length < 3) return _phone;
    const first2chars = _phone.slice(0, 2);
    return `${first2chars}-${_phone.slice(2)}`;
  },
  set: x => {
    if (x == undefined) return;

    if (form.value.person.countryCode != '+60') {
      form.value.person.phone = x;
      return;
    }

    let _phone = x.trim();
    if (_phone.startsWith('0')) _phone = _phone.replace('0', '');
    form.value.person.phone = _phone.replace('-', '');
  },
});

const confirmationTimer = ref(5);
const confirmationDialog = ref(false);

watch(confirmationDialog, x => {
  if (x) {
    const intervalId = setInterval(() => {
      confirmationTimer.value--;
      if (confirmationTimer.value <= 0) clearInterval(intervalId);
    }, 700);
  } else confirmationTimer.value = 5;
});

const phoneErrorMessage = ref();
const emailErrorMessage = ref();

const checkPhoneExist = _debounce(async () => {
  if (form.value.person.phone == undefined) return;
  const phone = `${form.value.person.countryCode}${form.value.person.phone}`;
  const { data } = await useCachedGetFetch(
    `/customer/check-phone-exist/${phone}${props.item?.id ? `/${props.item?.id}` : ''}`
  );

  const errorMessage = 'The phone number already exists.';
  if (data.value == 'true') {
    phoneErrorMessage.value = errorMessage;
    existsPhone.value = true;
  } else {
    if (phoneErrorMessage.value == errorMessage) phoneErrorMessage.value = null;
    existsPhone.value = false;
  }
}, 300);

watch([() => form.value.person.phone, () => form.value.person.countryCode], x =>
  checkPhoneExist()
);

const checkEmailExist = _debounce(async v => {
  if (v == undefined) return;
  const { data } = await useCachedGetFetch(
    `/customer/check-email-exist/${v}${props.item?.id ? `/${props.item?.id}` : ''}`
  );
  const errorMessage = 'The email already exists.';
  if (data.value == 'true') {
    emailErrorMessage.value = errorMessage;
    existsEmail.value = true;
  } else {
    if (emailErrorMessage.value == errorMessage) emailErrorMessage.value = null;
    existsEmail.value = false;
  }
}, 300);

watch(
  () => form.value.person.email,
  x => checkEmailExist(x)
);

const isMember = computed({
  get() {
    return form.value.isMember || form.value.isNewMember;
  },
  set(n: boolean) {
    form.value.isMember = n;
    form.value.isNewMember = n;
  },
});
const disabledMembership = computed(() => props.item?.isMember);

const handlePopupConfirmation = async () => {
  if (!formRef.value) return;
  const result = await formRef.value?.validate();
  if (result.valid) {
    confirmationDialog.value = true;
  }
};

const handleSubmit = async () => {
  const handleDone = (customer: any) => {
    return emits('done', {
      ...(customer ?? {}),
      optionName: `${customer?.name ?? ''} ${customer?.person?.fullPhone ?? ''}`,
      isNewMember: form.value?.isNewMember,
    });
  };

  if (form.value?.id)
    await usePatchFetch(`/customer/${form.value?.id}`, {
      body: form.value,
      onSuccess: x => handleDone(x),
    });
  else
    await usePostFetch('/customer/temp', {
      body: form.value,
      onSuccess: x => handleDone(x),
    });
};

onBeforeUnmount(() => {
  reset();
});
</script>

<style lang="scss">
.v-label {
  opacity: 1;
}
.c-error-area {
  border-radius: $secondary-border-radius;
  background-color: $grey-color;
  height: 100%;
  min-height: 100px;
  min-width: min(400px, 100%);
  padding: 12px 20px;
  color: $error-dark-color;
}
</style>
