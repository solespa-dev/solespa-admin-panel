<template>
  <v-row dense>
    <v-col
      cols="12"
      md="12"
      :class="['c-pagination col', { 'mb-4': enableOption }]"
    >
      <div class="d-flex justify-space-between gap-8">
        <div class="w-100 d-flex">
          <v-pagination
            v-if="enableOption"
            v-model="value"
            :length="props.serviceOption.length"
            rounded="circle"
            density="comfortable"
            total-visible="4"
          >
            <template #item="{ key, props }">
              <v-badge
                color="error"
                dot
                :modelValue="
                  !key.toString().startsWith('ellipsis-') &&
                  errorOptionIndex.includes(key)
                "
              >
                <div v-if="key.toString().startsWith('ellipsis-')">...</div>
                <v-btn
                  v-else
                  v-bind="props"
                  rounded="circle"
                  variant="flat"
                  density="comfortable"
                >
                  {{ key }}
                </v-btn>
              </v-badge>
            </template>
          </v-pagination>
        </div>
        <div class="d-flex gap-10 align-center">
          <CHDialog>
            <template #activator="{ props: activator }">
              <CHButton
                icon="mdi-delete"
                color="error"
                variant="tonal"
                v-bind="isEmptyOption ? undefined : activator"
                @click.stop="isEmptyOption ? emits('remove') : undefined"
                :disabled="props.serviceOption.length < 2"
              />
            </template>
            <CHCardConfirmation @confirm="emits('remove', true)">
              <h2 class="font-weight-semibold mb-3">Remove Service Option</h2>
              <p>
                Are you sure you want to delete
                <b>{{ props.serviceOption[value - 1].name }}</b> ?
              </p>
            </CHCardConfirmation>
          </CHDialog>
          <CHButton
            icon="mdi-plus"
            @click="emits('add')"
            :disabled="!enableOption"
          />
        </div>
      </div>
    </v-col>

    <v-col v-if="enableOption" cols="12" sm="6" class="col">
      <CHInputText
        v-model="props.serviceOption[value - 1].name"
        label="Option Name"
        required
      />
    </v-col>

    <v-col v-if="enableOption" cols="12" sm="6" class="col">
      <CHInputText
        v-model="props.serviceOption[value - 1].duration"
        label="Duration (Minutes)"
        number
        suffix="min"
        required
      />
    </v-col>

    <v-col cols="12" v-if="enableOption">
      <CHFormSection title="Pricing" :default-expand="!isUpdate">
        <v-col cols="12" class="col">
          <CHInputText
            v-model="props.serviceOption[value - 1].price"
            label="Default (RM)"
            required
          />
        </v-col>
        <v-col cols="12" class="col">
          <ServiceFormBundlePriceList
            v-model="props.serviceOption[value - 1].serviceOptionBundlePrice"
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" v-if="enableOption">
      <CHFormSection title="Express" :default-expand="!isUpdate">
        <template #header-append>
          <CHInputSwitch
            v-model="props.serviceOption[value - 1].expressible"
            label="Express"
            hide-details
            density="compact"
          />
        </template>
        <v-col cols="12" class="col">
          <CHInputSelect
            v-model="props.serviceOption[value - 1].expressType"
            label="Express Type"
            :use-options="useExpressTypeOptions"
            :returnObject="false"
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" md="6" v-if="enableOption">
      <CHFormSection title="Interval Time" :default-expand="!isUpdate">
        <v-col cols="12" md="6" class="col">
          <CHInputDuration
            v-model="props.serviceOption[value - 1].intervalTime"
            label="Task"
            defaultUnit="hour"
            :unitAccepts="['hour', 'day', 'week', 'month']"
            required
          />
        </v-col>
        <v-col cols="12" md="6" class="col">
          <CHInputDuration
            v-model="props.serviceOption[value - 1].touchupTime"
            label="Touch-up"
            defaultUnit="hour"
            :unitAccepts="['hour', 'day', 'week', 'month']"
            required
          />
        </v-col>
      </CHFormSection>
    </v-col>

    <v-col cols="12" md="6" v-if="enableOption">
      <CHFormSection title="Commision" :default-expand="!isUpdate">
        <v-col cols="12" sm="6" class="col">
          <CHInputText
            v-model="props.serviceOption[value - 1].onTimeCommision"
            label="Task Commision (RM)"
            number
            prefix="RM"
            required
          />
        </v-col>

        <v-col cols="12" sm="6" class="col">
          <CHInputText
            v-model="props.serviceOption[value - 1].earlyCommision"
            label="Early Commision (RM)"
            number
            prefix="RM"
            required
          />
        </v-col>
      </CHFormSection>
    </v-col>
    <!-- 
    <v-col v-if="enableOption" cols="12" sm="4" class="col">
      <CHInputSwitch v-model="props.serviceOption[value - 1].expressible" label="Express" />
    </v-col>

    <v-col v-if="enableOption" cols="12" sm="8" class="col">
      <CHInputSelect
        v-model="props.serviceOption[value - 1].expressType"
        label="Express Type"
        :use-options="useExpressTypeOptions"
        :disabled="!props.serviceOption[value - 1].expressible"
        :returnObject="false"
      />
    </v-col> -->
  </v-row>
</template>
<style lang="scss" scoped></style>
<script setup lang="ts">
const props = defineProps({
  serviceOption: { type: Array as PropType<ServiceOption[]>, required: true },
  errorOptionIndex: { type: Array as PropType<any[]>, required: true },
  expressTypeOptions: Array,
  isEmptyOption: Boolean,
  isUpdate: Boolean,
});
const value = defineModel<number>('modelValue', { default: 0 });
const enableOption = defineModel<boolean>('enableOption', { default: false });

const emits = defineEmits(['remove', 'add']);
</script>
