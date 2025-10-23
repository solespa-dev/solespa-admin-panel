<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`promotion-code/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
        </div>
      </template>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Promo Code Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.code" label="Promo Code" required />
      </v-col>

      <v-col cols="12" sm="6" md="4" class="col">
        <PromotionCodeFormToggleButton
          v-model="form.isPercentageMode"
          :class="[
            'toggle-button',
            {
              'value-active': form.isPercentageMode
                ? form.percentage
                : form.amount,
            },
          ]"
        />
      </v-col>

      <v-col cols="12" sm="6" md="8" class="col">
        <CHInputText
          v-if="form.isPercentageMode"
          v-model="form.percentage"
          label="Percentage"
          required
          number
          suffix="%"
        />
        <CHInputText
          v-else
          v-model="form.amount"
          label="Amount"
          required
          number
          prefix="RM"
        />
      </v-col>

      <v-col cols="12" class="col">
        <CHInputAutocomplete
          v-model="form.service"
          label="Services (Multiple Selection)"
          :useOptions="useServiceOptions"
          multiple
        />
      </v-col>

      <v-col cols="12" class="col">
        <CHInputText v-model="form.remark" label="Remarks" />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.toggle-button {
  transition: margin 0.3s;
}
</style>
<script setup lang="ts">
import type { PromotionCodeDTO } from '@stealzone/shared';
const props = defineProps({
  item: Object,
  fixedFields: [Object, String],
  handleSubmit: Function,
});

const stack = useStackState();

const pKey = 'promotion-code';
const { form, setForm, reset, isUpdate } = useForm<PromotionCodeDTO>({
  key: pKey,
  url: pKey,
  defaultValue: {
    active: true,
    isPercentageMode: true,
  },
  appearance: { header: { title: 'Promotion Code' } },
});

watch(
  () => props.item,
  x => {
    if (x) setForm(x);
    else reset();
  },
  { immediate: true }
);
</script>
