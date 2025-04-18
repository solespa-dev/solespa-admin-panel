<template>
  <CHForm :pKey h-fit-content>
    <template #header-append>
      <CHInputSelect
        v-model="type"
        :options="['Without Option', 'With Option']"
        density="compact"
        hide-details
        :returnObject="false"
        style="width: 200px"
      />
    </template>
    <template #footer-prepend>
      <div class="d-flex gap-8">
        <CHButtonConfirm
          v-if="form.id"
          @success="stack.pop"
          :deleteUrl="`service/${form.id}`"
          color="error"
          text="Delete"
          variant="tonal"
        />
      </div>
    </template>

    <v-col cols="12" md="9" class="col">
      <CHInputText
        v-model="form.name"
        label="Service Name"
        required
        :disabled="isUpdate"
      />
    </v-col>
    <v-col cols="12" md="3" class="col">
      <CHInputText
        v-model="form.priority"
        label="Priority"
        required
        number
        :max="999"
      />
    </v-col>
    <v-col cols="12" md="6" class="col" v-if="!form.enableOption">
      <CHInputDuration
        v-model="form.serviceOption[0].duration"
        label="Duration"
        required
        number
      />
    </v-col>
    <v-col cols="12" :md="form.enableOption ? 5 : 6" class="col">
      <CHInputDuration
        v-model="form.exptCompleteWithin"
        label="Complete In"
        defaultUnit="day"
        :unitAccepts="['day', 'week', 'month']"
        required
        number
      />
    </v-col>

    <v-col cols="12" v-if="!form.enableOption">
      <CHFormSection title="Pricing">
        <v-col cols="12" class="col">
          <CHInputText
            v-model="form.serviceOption[0].price"
            label="Default (RM)"
            required
          />
        </v-col>
        <v-col cols="12" class="col">
          <ServiceFormBundlePriceList
            v-model="form.serviceOption[0].serviceOptionBundlePrice"
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" md="6" v-if="!form.enableOption">
      <CHFormSection title="Express">
        <v-col cols="12" md="6">
          <CHInputSwitch
            v-model="form.serviceOption[0].expressible"
            label="Express"
          />
        </v-col>
        <v-col cols="12" md="6" class="col">
          <CHInputSelect
            v-model="form.serviceOption[0].expressType"
            :disabled="!form.serviceOption[0].expressible"
            label="Express Type"
            :useOptions="useExpressTypeOptions"
            :returnObject="false"
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" md="3" v-if="form.enableOption">
      <CHInputSwitch v-model="form.isOnHold" label="On Hold" />
    </v-col>

    <v-col cols="12" md="4" v-if="form.enableOption">
      <CHInputDuration
        v-model="form.onHoldTime"
        label="On Hold Interval Time"
        defaultUnit="day"
        :unitAccepts="['day', 'week', 'month']"
        :disabled="!form.isOnHold"
        required
        number
      />
    </v-col>

    <v-col cols="12" md="6" v-if="!form.enableOption">
      <CHFormSection title="On Hold">
        <v-col cols="12" md="6">
          <CHInputSwitch v-model="form.isOnHold" label="On Hold" />
        </v-col>

        <v-col cols="12" md="6" class="col">
          <CHInputDuration
            v-model="form.onHoldTime"
            label="On Hold Interval Time"
            defaultUnit="day"
            :unitAccepts="['day', 'week', 'month']"
            :disabled="!form.isOnHold"
            required
            number
          />
        </v-col>
      </CHFormSection>
    </v-col>
    <v-col cols="12" md="6" v-if="!form.enableOption">
      <CHFormSection title="Interval Time">
        <v-col cols="12" md="6" class="col">
          <CHInputDuration
            v-model="form.serviceOption[0].intervalTime"
            label="Task"
            defaultUnit="hour"
            :unitAccepts="['hour', 'day', 'week', 'month']"
            required
          />
        </v-col>
        <v-col cols="12" md="6" class="col">
          <CHInputDuration
            v-model="form.serviceOption[0].touchupTime"
            label="Touch-up"
            defaultUnit="hour"
            :unitAccepts="['hour', 'day', 'week', 'month']"
            required
          />
        </v-col>
      </CHFormSection>
    </v-col>
    <v-col cols="12" md="6" v-if="!form.enableOption">
      <CHFormSection title="Commision">
        <v-col cols="12" sm="6" class="col">
          <CHInputText
            v-model="form.serviceOption[0].onTimeCommision"
            label="Task Commision (RM)"
            number
            prefix="RM"
            required
          />
        </v-col>

        <v-col cols="12" sm="6" class="col">
          <CHInputText
            v-model="form.serviceOption[0].earlyCommision"
            label="Early Commision (RM)"
            number
            prefix="RM"
            required
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" v-if="form.enableOption">
      <div class="d-flex gap-10 align-center">
        <v-divider :thickness="2" class="border-opacity-50"></v-divider>
        <b class="text-no-wrap">Service Option</b>
        <v-divider :thickness="2" class="border-opacity-50"></v-divider>
      </div>
      <ServiceFormOption
        class="mt-4 mb-2"
        v-model="pageIndex"
        v-model:enableOption="form.enableOption"
        :serviceOption="form.serviceOption"
        :errorOptionIndex="errorOptionIndex"
        :isEmptyOption="verifyEmptyOptionForm(form)"
        :expressTypeOptions
        :isUpdate
        @remove="x => handleRemove(form, x)"
        @add="x => handleAddOption(form)"
      />
    </v-col>
    <!-- <template #actionsPrepend="{ isUpdate, form }">
        <CHInputSwitch
          v-model="form.active"
          label="Active"
          hide-details
          class="mr-4"
        />
        <CHInputSwitch
          v-model="form.isHighTask"
          label="High Task"
          hide-details
        />
      </template> -->
  </CHForm>
</template>
<style lang="scss" scoped>
.c-option {
  padding: 20px !important;
  border: 1px solid $grey-dark-color;
  border-radius: 12px;
}
</style>
<script setup lang="ts">
import type { ServiceDTO } from '@stealzone/shared';

const props = defineProps({ item: Object, fixedFields: [Object, String] });
const pageIndex = ref(1);
const errorOptionIndex = ref([]);

// const emptyOptionForm = () => useServiceOptionModel().form;

const { data: expressTypeOptions } = await useExpressTypeOptions();

const stack = useStackState();

const type = computed({
  get() {
    if (form.value.enableOption) return 'With Option';
    return 'Without Option';
  },
  set(x) {
    if (x === 'With Option') form.value.enableOption = true;
    else form.value.enableOption = false;
  },
});

const verifyEmptyOptionForm = form => {
  return _isEqual(form.serviceOption[pageIndex.value - 1], {});
};

const handleAddOption = form => {
  form.serviceOption.push({ serviceOptionBundlePrice: [] });
  pageIndex.value = form.serviceOption.length;
};

const handleRemove = (form, confirmationDialogOpened) => {
  form.serviceOption.splice(pageIndex.value - 1, 1);
  pageIndex.value > 1 ? pageIndex.value-- : (pageIndex.value = 1);
  if (confirmationDialogOpened) stack.pop();
};

// const handleSubmit = async (
//   model: Model,
//   submitHandler: SaveHandler,
//   afterSubmitHandler: AfterSaveHandler
// ) => {
//   errorOptionIndex.value = [];

//   // verify all service option
//   if (model.form?.serviceOption?.length > 1)
//     model.form?.serviceOption.forEach((option, i) => {
//       if (_isEmpty(option.name)) errorOptionIndex.value.push(i + 1);
//     });

//   let res: ResponsePayload;

//   if (_isEmpty(errorOptionIndex.value))
//     res = (await submitHandler()) as ResponsePayload;
//   else {
//     pageIndex.value = errorOptionIndex.value[0];
//     res = { status: { value: 'error' } } as ResponsePayload;
//   }

//   afterSubmitHandler(res);
// };

// const handleDelete = async () => {
//   await useDeleteFetch<number>(`/service/${props.item.id}`);
//   popActiveQueue('dialog');
//   popActiveQueue('dialog');
// };

// const props = defineProps({ item: Object });

const pKey = 'service';
const { form, setForm, reset, isUpdate } = useForm<ServiceDTO>(
  pKey,
  pKey,
  { active: true, serviceOption: [{ serviceOptionBundlePrice: [] }] },
  { preferences: { title: 'Service' } }
);

// watch(
//   () => props.item,
//   x => (x ? setForm(x) : reset()),
//   { immediate: true, deep: true }
// );
</script>
