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
        </div>
      </template>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.name"
          label="Service Category Name"
          required
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.priority"
          label="Priority (Big to Small)"
          :max="999"
          number
        />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputSwitch
          v-model="form.allowMultiple"
          label="Allow Unlimited Select"
        />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputText
          v-model="form.maxSelection"
          label="Limit"
          :disabled="form.allowMultiple"
          number
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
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
  defaultValue: { active: true },
  appearance: { header: { title: 'Service Category' } },
});

watch(
  () => props.item,
  x => {
    if (props.item?.id) setForm(x);
    else reset();
  },
  { immediate: true, deep: true }
);
</script>
