<template>
  <CHDialog>
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18">mdi-cog</v-icon>
          <div class="body-1">Preference</div>
        </div>
      </v-list-item>
    </template>
    <CHCard>
      <CHForm :ch-key="pKey" h-fit-content local @submit="handleSubmit">
        <CHInputText
          hideDetails
          v-model.number="form.penaltyLimit"
          label="Reject Penalty Limit"
          number
        />
      </CHForm>
    </CHCard>
  </CHDialog>
</template>

<script lang="ts" setup>
const penaltyLimit = usePenaltyLimitConfig();

const pKey = 'performance-reject-penalty-limit';
const { form, setForm } = useForm<{ id?: number; penaltyLimit: number }>({
  key: pKey,
  url: pKey,
  defaultValue: { penaltyLimit: penaltyLimit.value },
  appearance: { header: { title: 'Setting', noTitlePrefix: true } },
  afterSuccess: { reset: false },
});

const snackbar = useSnackbar();
const stack = useStackState();

watch(penaltyLimit, x => setForm(x), { immediate: true });

const handleSubmit = () => {
  penaltyLimit.value = form.value.penaltyLimit;
  snackbar.success('Saved successfully');
  stack.pop();
};
</script>

<style lang="scss" scoped></style>
