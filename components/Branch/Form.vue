<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`branch/${form.id}`"
            color="error"
            text="Delete"
            variant="tonal"
          />
        </div>
      </template>

      <v-col cols="12" sm="8" class="col">
        <CHInputText v-model="form.name" label="Branch Name" required />
      </v-col>
      <v-col cols="12" sm="4" class="col">
        <CHInputText v-model="form.codePrefix" label="Code Prefix" />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.address.shortAddress" label="Address" />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { BranchDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'branch';
const { form, setForm, reset } = useForm<BranchDTO>(
  pKey,
  pKey,
  { active: true, address: { shortAddress: '' } },
  { preferences: { title: 'Branch' } }
);

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
