<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`service-category/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
          <v-divider vertical v-if="form.id" class="ml-3"></v-divider>
          <CHInputSwitch
            v-model="form.active"
            label="Active"
            hide-details
            density="compact"
          />
        </div>
      </template>
      <v-col cols="12" sm="7">
        <CHInputText
          v-model="form.name"
          label="Name"
          required
          density="comfortable"
        />
      </v-col>
      <v-col cols="12" sm="5">
        <CHInputText
          v-model="form.priority"
          label="Priority"
          :max="999"
          number
          hint="Big to Small"
          density="comfortable"
        />
      </v-col>
      <v-col cols="12" sm="6">
        <CHInputSwitch
          v-model="form.allowMultiple"
          label="Allow Unlimited Select"
          density="comfortable"
        />
      </v-col>
      <v-col cols="12" sm="6">
        <CHInputText
          v-model="form.maxSelection"
          label="Limit"
          :disabled="form.allowMultiple"
          density="comfortable"
          number
        />
      </v-col>
      <v-col cols="12">
        <CHFormSection title="Delay Option" class="w-100">
          <v-col cols="12">
            <CHInputArray
              v-model.number="form.delayOptions"
              :schema="
                (uniqueKey: number) => ({
                  day: 0,
                  optionName: '0 day delay',
                  uniqueKey,
                })
              "
              v-slot="{ index }"
            >
              <v-row dense>
                <v-col cols="4" sm="3">
                  <CHInputText
                    v-model="form.delayOptions[index].day"
                    label="Day"
                    required
                    number
                    density="comfortable"
                  />
                </v-col>
                <v-col cols="8" sm="9">
                  <CHInputText
                    v-model="form.delayOptions[index].text"
                    label="Text"
                    density="comfortable"
                    required
                  />
                </v-col>
              </v-row>
            </CHInputArray>
          </v-col>
        </CHFormSection>
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ServiceCategoryDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'service-category';
const { form, setForm, reset } = useForm<ServiceCategoryDTO>({
  key: pKey,
  url: pKey,
  defaultValue: {
    active: true,
    allowMultiple: false,
    delayOptions: [
      { day: 3, text: '1 - 3 days delay' },
      { day: 7, text: '4 - 7 days delay' },
    ],
  },
  appearance: { header: { title: 'Service Category' } },
});

watch(
  () => props.item,
  x => {
    if (x?.itemCategory?.id) setForm(x);
    else reset();
  },
  { immediate: true, deep: true }
);
</script>
