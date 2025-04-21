<template>
  <CHButtonConfirm
    v-if="!disabledPrint && props.order?.canceledAt == null"
    title="Confirm Reprint Label"
    @confirm="handleReprint"
  >
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18">mdi-printer-pos-outline</v-icon>
          <div class="body-1">Reprint Label</div>
        </div>
      </v-list-item>
    </template>
    <div class="text-justify">Are you sure you want to reprint the label?</div>
  </CHButtonConfirm>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';
const props = defineProps({ order: Object as PropType<OrderDTO> });

const dayjs = useDayjs();
const disabledPrint = computed(
  () => window?.flutter_inappwebview?.callHandler == undefined
);

const stack = useStackState();

const handleReprint = () => {
  const orderItemPriceDetail = props.order?.orderItem?.map(x => ({
    ..._pick(x, [
      'name',
      'orderItemEstEndedAt',
      'isExpress',
      'expressFee',
      'no',
    ]),
    serviceOption: x.serviceOption?.map(y => ({
      name: y.name,
      service: y.service.name,
      enableOption: y.service.enableOption,
      price: y.price,
    })),
  }));

  window?.flutter_inappwebview
    ?.callHandler(
      'printlabel',
      JSON.stringify(
        orderItemPriceDetail.map(x => ({
          orderno: `#${props.order?.no}`,
          itemno: x.no,
          ...Object.fromEntries(
            x.serviceOption?.map((y, i) => [
              `service${i + 1}`,
              `${y.service}${y.name?.trim() == '' || !y.enableOption ? '' : `(${y.name})`}`,
            ])
          ),
          date: dayjs(props.order?.createdAt).format('DD.MM.YYYY'),
        }))
      )
    )
    .then(result => {
      // console.log(result);
      // alert(result);
      stack.pop();
    });
};
</script>
