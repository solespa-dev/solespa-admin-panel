<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`courier-company/${form.id}`"
            color="error"
            text="Delete"
            variant="tonal"
          />
        </div>
      </template>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Courier Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { CourierCompanyDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'courier-company';
const { form, setForm, reset } = useForm<CourierCompanyDTO>(
  pKey,
  pKey,
  { active: true },
  { preferences: { title: 'Courier Company' } }
);

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
