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

    <CHContainer class="d-flex flex-column pb-4 flex-1">
      <v-row dense>
        <v-col cols="12">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">
            Your Name *
          </div>
          <CHInputText
            v-model="form.name"
            placeholder=""
            hide-details
            class="mb-3"
          />
        </v-col>
        <v-col cols="12" md="6">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">
            Phone Number *
          </div>
          <CHInputPhone
            v-model:phone="form.person.phone"
            v-model:country-code="countryCode"
          />
        </v-col>
        <v-col cols="12" md="6">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">Email *</div>
          <CHInputText
            v-model="form.person.email"
            email
            :rules="[checkEmailExist]"
            placeholder=""
            hide-details
            class="mb-3"
          />
        </v-col>
        <v-col cols="12" md="6">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">
            Date of Birth
          </div>
          <CHInputDatePicker
            v-model="form.person.dob"
            hide-details
            class="mb-3"
          />
        </v-col>
        <v-col cols="12" md="6">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">Gender</div>
          <CHInputSelect
            v-model="form.person.gender"
            :options="genderOptions"
            hide-details
            :return-object="false"
            class="mb-3"
          />
        </v-col>
        <v-col cols="12">
          <div class="text-body-1 font-weight-semibold my-1 ml-4">Address</div>
          <CHInputText
            v-model="form.person.address.shortAddress"
            placeholder=""
            hide-details
            class="mb-8"
          />
        </v-col>
        <v-col cols="12">
          <v-divider class="mt-4 mb-5"></v-divider>
          <div class="d-flex justify-space-between flex-wrap gap-10">
            <div>
              <div class="text-body-1 font-weight-semibold my-1 ml-4">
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
            <div class="c-error-area text-body-2 font-weight-semibold">
              <v-slide-x-transition group>
                <li v-if="nameErrorMessage">{{ nameErrorMessage }}</li>
                <li v-if="phoneErrorMessage">{{ phoneErrorMessage }}</li>
                <li v-if="emailErrorMessage">{{ emailErrorMessage }}</li>
              </v-slide-x-transition>
            </div>
          </div>
        </v-col>
      </v-row>

      <div>
        <div class="d-flex justify-end align-end mt-4 mb-1">
          <CHButton
            style="height: 60px; min-width: 200px; border-radius: 150px"
            @click="handleSubmit"
            :disabled="pending"
          >
            Save
          </CHButton>
        </div>
      </div>
    </CHContainer>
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

const pending = ref(false);

const pKey = 'customer';
const { form, setForm, reset, isUpdate } = useForm<CustomerDTO>(
  pKey,
  pKey,
  {
    active: true,
    person: { address: {}, countryCode: '+60' },
    createdAt: undefined,
  },
  { preferences: { title: 'Customer' } }
);

const handleBack = () => emits('back');

const nameErrorMessage = ref<string | null>(null);
const phoneErrorMessage = ref<string | null>(null);
const emailErrorMessage = ref<string | null>(null);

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
}, 600);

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
}, 600);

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

const validateEmail = (email: string) => {
  return String(email)
    .toLowerCase()
    .match(/^\S+@\S+\.\S+$/);
};

const handleSubmit = async () => {
  pending.value = true;
  if (_isEmpty(_trim(form.value.name)))
    nameErrorMessage.value = 'Name is required.';
  else nameErrorMessage.value = null;

  if (_isEmpty(_trim(form.value.person.email)))
    emailErrorMessage.value = 'Email is required.';
  else if (!validateEmail(form.value.person.email))
    emailErrorMessage.value = 'Email format invalid.';
  else if (existsEmail.value) emailErrorMessage.value = 'Email already exists.';
  else emailErrorMessage.value = null;

  if (_isEmpty(_trim(form.value.person.phone)))
    phoneErrorMessage.value = 'Phone number is required.';
  else if (existsPhone.value)
    phoneErrorMessage.value = 'Phone number already exists.';
  else phoneErrorMessage.value = null;

  if (
    nameErrorMessage.value != null ||
    emailErrorMessage.value != null ||
    phoneErrorMessage.value != null
  ) {
    pending.value = false;
    return;
  }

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

  pending.value = false;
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
