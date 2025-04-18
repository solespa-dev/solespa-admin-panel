import type {
  OrderDTO,
  OrderItemDTO,
  PointTrackingDTO,
} from '@stealzone/shared';

export default (order: Ref<OrderDTO>) => {
  const _redeemableService = useState<PointTrackingDTO[]>(
    'pos-redeemable-service'
  );

  const currentCollectService = useState<PointTrackingDTO[]>(
    'pos-current-collect-service',
    () => []
  );

  const redeemableService = computed(() => [
    ...(_redeemableService.value ?? []),
    ...currentCollectService.value,
  ]);

  const isUnlockedLoyaltystamp = computed(
    () => order.value?.customer?.isMember || order.value?.customer?.isNewMember
  );

  watchEffect(() => {
    if (!isUnlockedLoyaltystamp.value) currentCollectService.value = [];
  });

  const countServiceOption = computed(() =>
    _countBy(
      _flatten(order.value?.orderItem?.map(x => x.serviceOption)),
      x => x.id
    )
  );

  const processOrderItem = (
    redeemableService: PointTrackingDTO[],
    disallowRedeem?: boolean
  ) => {
    return (
      _orderBy(order.value?.orderItem, x => _toNumber(x.no?.split('/')[0])) ??
      []
    )?.map((x: OrderItemDTO) => ({
      ...x,
      serviceOption: x.serviceOption?.map(y => {
        const oiso = x?.orderItemServiceOption;
        let price = y.price;
        if (y.id && countServiceOption.value[y.id] > 1) {
          const bundlePrice = _orderBy(
            y.serviceOptionBundlePrice,
            x => x.quantity,
            'desc'
          )?.find(x => x.quantity <= countServiceOption.value[y.id!]);
          price = bundlePrice?.price ?? price;
        }
        const priceFoundInOISO = oiso?.find(z => z?.serviceOption?.id == y.id);
        if (priceFoundInOISO) price = priceFoundInOISO.price;
        else if (!disallowRedeem) {
          const index = redeemableService.findIndex(
            x => x.service.id == y?.service?.id
          );
          if (index > -1) {
            price = 0;
            redeemableService.splice(index, 1);
          }
        }
        return { ...y, price };
      }),
    }));
  };

  const orderItemFormProcessed = computed(() => {
    const rs = _cloneDeep(redeemableService.value ?? []);
    return processOrderItem(rs);
  });

  const orderItemFormWithoutCurrentCollectProcessed = computed(() => {
    const rs = _cloneDeep(_redeemableService.value ?? []);
    return processOrderItem(rs, true);
  });

  // Count Amount ----------------------------------------------------------------
  const { membershipPrice, expressPrices } = useSharedState();

  const membershipFee = computed(
    () =>
      order.value?.payment?.membershipFee ?? membershipPrice?.value?.value ?? 10
  );

  const shippingFee = computed(() => order.value?.shipment?.courier?.price);

  const subtotal = computed(() => {
    if (_isNumber(order.value?.payment?.total))
      return order.value?.payment?.total + order.value?.payment?.discount;
    return (
      _sumBy<OrderItemDTO>(orderItemFormProcessed.value, x => {
        const getExpressFee = (type?: number) =>
          type == 2
            ? expressPrices?.value?.expressFee2
            : expressPrices?.value?.expressFee1;
        const expressFee = _toNumber(
          getExpressFee(
            _maxBy(x.serviceOption, y =>
              _toNumber(getExpressFee(y.expressType) ?? '10')
            )?.expressType
          ) ?? '10'
        );
        return (
          _sumBy(x.serviceOption, x => x.price ?? 0) +
          (x.isExpress ? (expressFee ?? 10) : 0)
        );
      }) +
      (order.value?.payment?.membershipFee ??
        _toNumber(
          order.value?.customer?.isNewMember ? membershipFee.value : 0
        )) +
      (order.value?.shipment?.courier?.price ?? 0)
    );
  });
  const discount = computed(() => {
    if (order.value?.payment?.discount) return order.value?.payment?.discount;
    const promotion = order.value?.promotionCode;
    if (promotion && promotion?.isPercentageMode)
      return (subtotal.value * +promotion?.percentage) / 100;
    if (promotion) return Math.min(+promotion?.amount, subtotal.value);
    return 0;
  });
  const total = computed(() => {
    const _total = order.value?.payment?.total - order.value?.refundedAmount;
    if (_total) return _total;
    return subtotal.value - discount.value;
  });
  // AFTER CREATE =================================================================================================
  const orderItemProcessed = computed(() =>
    (order.value?.orderItem ?? [])?.map((x: OrderItemDTO) => ({
      ...x,
      serviceOption: x.serviceOption?.map(y => {
        return {
          ...y,
          staffTask: _orderBy(x.staffTask, x => x.version, 'desc')?.find(
            z => z.serviceOption.id == y.id
          ),
        };
      }),
    }))
  );

  return {
    orderItemFormWithoutCurrentCollectProcessed,
    currentCollectService,
    isUnlockedLoyaltystamp,
    orderItemFormProcessed,
    redeemableService,
    membershipFee,
    shippingFee,
    subtotal,
    discount,
    total,
    refundAmount: order.value.refundedAmount,
    refundRemark: order.value.refundedRemark,
  };
};
