<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`item-category/${form.id}`"
            color="error"
            text="Delete"
            variant="tonal"
          />
        </div>
      </template>
      <v-col cols="12" class="col">
        <CHInputFileUploader v-model="iconKeys" />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Item Category Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'item-category';
const { form, setForm, reset } = useForm<ItemCategoryDTO>(
  pKey,
  pKey,
  { active: true },
  { preferences: { title: 'Item Category' } }
);

const iconKeys = computed({
  get: () => (form.value.iconKey ? [form.value.iconKey] : []),
  set: (x: string[]) => {
    if (!_isEmpty(x)) form.value.iconKey = x[0];
    else form.value.iconKey = null;
  },
});

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
