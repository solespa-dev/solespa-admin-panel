<template>
  <CHCard>
    <CHForm :ch-key="pKey" title="Staff" :handleSubmit>
      <v-col cols="12" sm="3" class="col">
        <CHInputText v-model="form.name" label="Staff Name" required />
      </v-col>
      <v-col cols="12" sm="5" class="col">
        <CHInputText v-model="form.person.email" label="Email" email required />
      </v-col>

      <v-col cols="12" sm="4" class="col">
        <CHInputText
          v-model="form.password"
          label="Password"
          :required="!isUpdate"
        />
      </v-col>
      <v-col cols="12">
        <CHFormSection title="Personal Info">
          <v-col cols="12" sm="5" class="col">
            <CHInputPhone
              v-model:phone="form.person.phone"
              v-model:country-code="form.person.countryCode"
              label="Phone"
            />
          </v-col>
          <v-col cols="12" sm="3" class="col">
            <CHInputSelect
              v-model="form.person.gender"
              label="Gender"
              :options="genderOptions"
            />
          </v-col>
          <v-col cols="12" sm="4" class="col">
            <CHInputDatePicker
              v-model="form.person.dob"
              label="Date of Birth"
            />
          </v-col>

          <v-col cols="12" class="col">
            <CHInputText
              v-model="form.person.address.shortAddress"
              label="Address"
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12">
        <CHFormSection title="Role & Working Hour">
          <v-col cols="12" sm="6" class="col">
            <CHInputSelect
              v-model="form.role"
              label="Role"
              :useOptions="useRoleOptions"
              required
            />
          </v-col>
          <v-col cols="12" sm="6" class="col">
            <CHInputSelect
              v-model="form.staffWorkingHourGroup"
              label="Working Hour"
              :useOptions="useStaffWorkingHourGroupOptions"
              :disabled="fixedFields?.includes('staffWorkingHourGroup')"
              clearable
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12">
        <CHFormSection title="Offdays">
          <v-col cols="12" sm="6" class="col">
            <CHInputSelect
              v-model="offdays"
              :options="dayOptions"
              label="Offdays"
              multiple
            />
          </v-col>

          <v-col cols="12" sm="3" class="col">
            <CHInputText
              v-model="form.annualLeaveLimit"
              label="Annual Leave Limit"
              required
              number
              suffix="days"
            />
          </v-col>

          <v-col cols="12" sm="3" class="col">
            <CHInputText
              v-model="form.paternityLeaveLimit"
              label="Paternity Leave Limit"
              required
              number
              suffix="days"
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12">
        <CHFormSection title="Validity">
          <template #header-append>
            <b>
              {{
                form.validStartFrom
                  ? $dayjs(form.validStartFrom).format('DD/MM/YYYY')
                  : ''
              }}
              -
              {{
                form.validEndAt
                  ? $dayjs(form.validEndAt).format('DD/MM/YYYY')
                  : 'Forever'
              }}
            </b>
          </template>

          <v-col cols="12" sm="6" class="col">
            <CHInputDatePicker
              v-model="form.validStartFrom"
              label="Valid Start From"
            />
          </v-col>

          <v-col cols="12" sm="6" class="col">
            <CHInputDatePicker
              v-model="form.validEndAt"
              label="Valid End At"
              clearable
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12">
        <CHFormSection title="Start Task Precondition">
          <v-col cols="6" sm="2" class="col">
            <CHInputText
              label="To Arrange"
              v-model.number="form.startTaskPrecondition.toArrange"
              number
              :min="0"
              required
            />
          </v-col>

          <v-col cols="6" sm="2" class="col">
            <CHInputText
              label="To Photo"
              v-model.number="form.startTaskPrecondition.toPhoto"
              number
              :min="0"
              required
            />
          </v-col>

          <v-col cols="6" sm="2" class="col">
            <CHInputText
              label="To Respond"
              v-model.number="form.startTaskPrecondition.toRespond"
              number
              :min="0"
              required
            />
          </v-col>
          <v-col cols="6" sm="2" class="col">
            <CHInputText
              label="To Fulfill"
              v-model.number="form.startTaskPrecondition.toFulfill"
              number
              :min="0"
              required
            />
          </v-col>

          <v-col cols="12" sm="4" class="col">
            <CHInputText
              label="To IP + TU + QC"
              v-model.number="form.startTaskPrecondition.toIpTuQc"
              number
              :min="0"
              required
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12">
        <v-divider class="mb-4"></v-divider>
      </v-col>

      <v-col cols="12" sm="4" class="col">
        <CHInputSwitch
          v-model="form.onlySpecialisedService"
          label="Only Specialised Service"
        />
      </v-col>
      <v-col cols="12" sm="8" class="col">
        <CHInputAutocomplete
          v-model="form.specialisedService"
          :useOptions="useServiceOptions"
          label="Specialised In"
          multiple
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.highTaskLimit"
          label="Daily High Task Limit"
          required
          number
        />
      </v-col>

      <template #footer-prepend>
        <div class="d-flex align-center gap-5">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`staff/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
          <v-divider v-if="form.id" vertical class="ml-3 mr-4"></v-divider>
          <CHInputSwitch
            v-model="form.active"
            label="Active"
            hide-details
            class="mr-4"
          />
        </div>
      </template>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-divider {
  width: 100%;
  border-bottom: 1px solid $grey-color;
  margin-bottom: 18px;
}
</style>
<script setup lang="ts">
import type { StaffDTO } from '@stealzone/shared';

const props = defineProps({ item: Object, fixedFields: Array });
const emits = defineEmits(['delete']);

const stack = useStackState();

const dayjs = useDayjs();

const pKey = 'staff';
const { form, setForm, reset, isUpdate } = useForm<StaffDTO>({
  key: pKey,
  url: pKey,
  defaultValue: {
    active: true,
    person: { address: {} },
    offdays: [],
    specialisedService: [],
    validStartFrom: dayjs().format('YYYY-MM-DD'),
    startTaskPrecondition: {
      toArrange: 0,
      toPhoto: 0,
      toRespond: 0,
      toFulfill: 30,
      toIpTuQc: 30,
    },
  },
  appearance: { header: { title: 'Staff' } },
});

watch(
  () => props.item,
  x => {
    if (x)
      setForm({
        ...x,
        startTaskPrecondition: {
          toArrange: x.startTaskPrecondition?.toArrange ?? 0,
          toPhoto: x.startTaskPrecondition?.toPhoto ?? 0,
          toRespond: x.startTaskPrecondition?.toRespond ?? 0,
          toFulfill: x.startTaskPrecondition?.toFulfill ?? 30,
          toIpTuQc: x.startTaskPrecondition?.toIpTuQc ?? 30,
        },
      });
    else reset();
  },
  { immediate: true }
);

const offdays = computed({
  get: () => dayOptions.filter(y => form.value.offdays.includes(y.id)),
  set: (v: { id: number }[]) => (form.value.offdays = v.map(y => y.id ?? y)),
});

const handleSubmit = async () => {
  // const form = model.value.form;
  // form.offdays = form.offdays.map((y: { id: number }) => y.id ?? y);
  // return afterSubmitHandler((await submitHandler(form)) as ResponsePayload);
};
</script>
