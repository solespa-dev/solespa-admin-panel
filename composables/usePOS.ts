import type {
  ItemCategoryDTO,
  OrderDTO,
  OrderItemDTO,
  PointTrackingDTO,
  ServiceCategoryDTO,
  ServiceOptionDTO,
} from '@stealzone/shared';

export default (fetch?: boolean) => {
  const branch = useBranchConfig();
  const order = useState<OrderDTO>(
    'pos-order',
    () =>
      ({
        branch: branch.value,
        orderItem: [] as OrderItemDTO[],
        shipment: {},
        payment: {},
        needToSendReceipt: true,
      }) as OrderDTO
  );

  watch(
    [branch, order],
    ([x]) => {
      order.value.branch = x;
    },
    { deep: true, immediate: true }
  );

  const itemCategoryOption = useState<ItemCategoryDTO[]>(
    'pos-item-category-option'
  );

  const redeemableService = useState<PointTrackingDTO[]>(
    'pos-redeemable-service'
  );

  const index = useState('pos-index', () => 0);

  const currentOrderItem = computed(() => {
    const coi = order.value.orderItem[index.value];

    if (coi)
      return {
        value: order.value.orderItem[index.value],
        edited: !_isEmpty(coi.serviceOption),
        itemCategory: coi.itemCategory,
        serviceOption: coi.serviceOption,
        serviceOptionIds: coi.serviceOption.map(x => x.id),
        serviceIds: coi.serviceOption.map(x => x.service.id),
        serviceCategory: (itemCategoryOption.value ?? [])?.find(
          x => x.id == coi.itemCategory.id
        )?.serviceCategory,
      };
    else return {};
  });

  const addOrderItem = () => {
    if (_isEmpty(itemCategoryOption.value)) return;
    order.value.orderItem.push({
      itemCategory: { id: itemCategoryOption.value[0].id },
      serviceOption: [] as ServiceOptionDTO[],
      remark: '',
      isExpress: false,
    } as OrderItemDTO);
  };

  const toggleServiceOption = (
    serviceOption: ServiceOptionDTO & { category: ServiceCategoryDTO }
  ) => {
    const targetServiceOption = currentOrderItem.value.value?.serviceOption;

    let ableToAdd = true;
    if (!serviceOption?.category?.allowMultiple) {
      let counter = 1;
      const categoryServiceIds = serviceOption?.category.service.map(
        x => x?.id
      );
      for (const id of categoryServiceIds) {
        if (currentOrderItem.value.serviceIds?.includes(id)) counter++;
        if (counter > serviceOption?.category.maxSelection) {
          ableToAdd = false;
          break;
        }
      }
    }

    // add service -----------------
    if (
      ableToAdd &&
      !currentOrderItem.value.serviceIds?.includes(serviceOption.service.id)
    ) {
      if (
        !serviceOption?.expressible &&
        currentOrderItem.value.value?.isExpress
      )
        currentOrderItem.value.value.isExpress = false;

      return targetServiceOption?.push(serviceOption);
    }

    // change option/remove service -----------------
    const serviceOptionIndex = targetServiceOption?.findIndex(
      x => x.service.id == serviceOption.service.id
    );

    if (
      _isNumber(serviceOptionIndex) &&
      targetServiceOption &&
      serviceOptionIndex >= 0
    ) {
      // - change option
      if (targetServiceOption[serviceOptionIndex]?.id !== serviceOption?.id)
        return (targetServiceOption[serviceOptionIndex] = serviceOption);

      // - remove service
      targetServiceOption.splice(serviceOptionIndex, 1);
    }
  };

  const reset = () => {
    order.value = {
      branch: branch.value,
      orderItem: [] as OrderItemDTO[],
      shipment: {},
      payment: {},
      needToSendReceipt: true,
    } as OrderDTO;
    index.value = 0;
    addOrderItem();
  };

  if (fetch) {
    const { data: itemCategory } = useCachedGetFetch<ItemCategoryDTO[]>(
      '/item-category/options'
    );
    watch(itemCategory, x => {
      itemCategoryOption.value = x ?? [];
      if (_isEmpty(order.value.orderItem)) reset();
    });

    const { data: _redeemableService } = useCachedGetFetch<PointTrackingDTO[]>(
      () =>
        `point-tracking/customer/redeemable-service/${order.value?.customer?.id}`,
      { watch: [() => order.value?.customer?.id] }
    );

    watch(_redeemableService, x => (redeemableService.value = x ?? []));
  }

  return {
    index,
    order,
    addOrderItem,
    toggleServiceOption,
    reset,
    currentOrderItem,
    itemCategoryOption,
  };
};
