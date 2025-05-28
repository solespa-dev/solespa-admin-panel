<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <OrderDetailItemAdjustDateDisplay
          :orderItemId="props.item?.id"
          :serviceOption="props.serviceOption"
          :form
        />
      </v-col>

      <v-col cols="12" class="col">
        <div class="d-flex gap-15 align-center" style="min-height: 60px">
          <CHInputDatePicker
            v-model="form.date"
            hide-details
            location="right"
          />
        </div>
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-display {
  background-color: $grey-color;
  padding: 20px;
  border-radius: $primary-border-radius;
  margin-bottom: 15px;
}
</style>
<script setup lang="ts">
import type {
  DateAdjustmentDTO,
  ServiceOptionDTO,
  OrderItemDTO,
} from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<{ id: number; date: string | null }>,
  serviceOption: Array<ServiceOptionDTO>,
});

const stack = useStackState();
const dayjs = useDayjs();

const pKey = 'order-item/adjust-date';
const { form, setForm, reset, isUpdate } = useForm<DateAdjustmentDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { date: dayjs().format('YYYY-MM-DD') },
  appearance: { header: { title: 'Date Adjustment', noTitlePrefix: true } },
});

watch(
  () => props.item,
  x => {
    if (x) setForm({ ...x, date: x.date ?? dayjs().format('YYYY-MM-DD') });
  },
  { immediate: true }
);
</script>
