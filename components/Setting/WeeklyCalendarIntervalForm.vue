<template>
  <CHCard>
    <CHForm :ch-key="pKey" local @submit="handleUpdate" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.number="form.intervalStart"
          label="Interval Start"
          required
          number
          :rules="[ruleStart]"
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.number="form.intervalEnd"
          label="Interval End"
          required
          number
          :rules="[ruleEnd]"
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-divider {
  width: 100%;
  border-bottom: 1px solid $grey-color;
  margin-bottom: 18px;
}
</style>
<script setup lang="ts">
type WeeklyCalendarIntervalDTO = {
  id?: number;
  intervalStart: number;
  intervalEnd: number;
};

const props = defineProps({ item: Object, fixedFields: [Object, String] });

const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();

const stack = useStackState();

const pKey = 'weekly-calendar-interval';
const { form, setForm } = useForm<WeeklyCalendarIntervalDTO>({
  key: pKey,
  url: pKey,
  mode: 'update',
  appearance: { header: { title: 'Weekly Calendar Interval' } },
});

watch(weeklyCalendarInterval, x => setForm(x), { immediate: true });

const snackbar = useSnackbar();

const handleUpdate = () => {
  weeklyCalendarInterval.value = {};
  weeklyCalendarInterval.value.intervalStart = form.value?.intervalStart;
  weeklyCalendarInterval.value.intervalEnd = form.value?.intervalEnd;
  snackbar.success('Weekly Calendar Interval Updated');
  stack.pop();
};

const ruleStart = (v: any) =>
  (_parseInt(v) < form.value?.intervalEnd && _parseInt(v) >= 0) ||
  `Value must between 0 - ${form.value?.intervalEnd - 1}`;

const ruleEnd = (v: any) =>
  (_parseInt(v) > form.value?.intervalStart && _parseInt(v) <= 24) ||
  `Value must between ${form.value?.intervalStart + 1} - 24`;
</script>
