<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" sm="6" class="col">
        <CHInputText
          v-model.number="form.rangeFrom"
          label="Range From"
          required
          number
          :max="form.rangeTo - 1"
        />
      </v-col>

      <v-col cols="12" sm="6" class="col">
        <CHInputText
          v-model.number="form.rangeTo"
          label="Range To"
          required
          number
          :min="form.rangeFrom + 1"
        />
      </v-col>

      <v-col cols="12" sm="6" class="col">
        <CHInputText v-model="form.grade" label="Grade" required />
      </v-col>

      <v-col cols="12" sm="6" class="col">
        <CHInputText v-model="form.position" label="Position" required />
      </v-col>

      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.commision"
          label="Commision"
          number
          prefix="RM"
        />
      </v-col>

      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`performance-commision/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
        </div>
      </template>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { PerformanceCommisionDTO } from '@stealzone/shared';

const props = defineProps({ pKey: { type: String, required: true } });

const stack = useStackState();

const { form } = useForm<PerformanceCommisionDTO>({
  key: props.pKey,
  url: props.pKey,
  defaultValue: { rangeFrom: 0, rangeTo: 100 },
  appearance: { header: { title: 'Performance Grading' } },
});
</script>
