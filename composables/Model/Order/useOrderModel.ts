export type OrderEntities = BaseEntities &
  BaseItemEntities & {
    historyKey: Entity<string>;
    no: Entity<string>;
    discount: Entity<number>;
    total: Entity<number>;
    _discount: Entity<number>;
    _total: Entity<number>;
    paymentDiscount: Entity<number>;
    paymentStatus: Entity<string>;
    paymentMethod: Entity<string>;
    isEmailSent: Entity<boolean>;
    isPickedUp: Entity<boolean>;
    quantity: Entity<number>;
    pickedUpAt: Entity<Date>;
    canceledAt: Entity<Date>;
    estimatedDueDate: Entity<string>;
    promotionCode: Entity<PromotionCode | null>;
    customer: Entity<Customer | null>;
    customerName?: Entity<string>;
    staff: Entity<CoreOptions | null>;
    staffName?: Entity<string>;
    branch: Entity<CoreOptions | null>;
    orderItem: Entity<OrderItem[]>;
    payment: Entity<Payment>;
    needToSendReceipt: Entity<boolean>;
    isNotCompletedQc: Entity<boolean>;
    isNotCompletedPickup: Entity<boolean>;
    receiptSentAt?: Entity<Date>;
    pickupMessageSentAt?: Entity<Date>;
    status: Entity<{ value: string; type: string }>;
    currentCollectService: Entity<CoreOptions[]>;
    encryptCode: Entity<string>;
    refundedAmount: Entity<number>;
    refundedAt: Entity<Date>;
    refundedRemark: Entity<string>;
    shipment: Entity<Shipment>;
  };

export default function (
  v: Record<string, any> = {},
  membershipFee?: number | null,
  expressFees?: { value: { expressFee1: number; expressFee2: number } },
  getRedeemableService?: boolean
): Model<OrderEntities> {
  const props = useCoreModel<OrderEntities>(
    "order",
    (e) => {
      setupEntities(e, v, ["id"]);
      e.status = {
        value: getOrderStatus(v.statusText),
        tableHeader: { title: "Status", slotName: SlotName.TABLE_CHIP },
      };
      e.no = { value: v.no, tableHeader: { title: "Order ID", slotName: SlotName.STRONG_VALUE } };
      e.createdAt = {
        value: v.createdAt,
        tableHeader: { title: "Order Date", slotName: SlotName.DT_DISPLAYER },
      };
      e.quantity = { value: v.orderItem?.length ?? 0, tableHeader: { title: "Quantity" } };
      e.staffName = { value: v.staff?.name };
      e.customerName = {
        value: `<b style="white-space:nowrap">${v.customer?.name}</b><br/>${v.customer?.person?.fullPhone}`,
        tableHeader: { title: "Customer", slotName: SlotName.OTHER },
      };
      e.paymentDiscount = { value: v.payment?.discount };
      e.estimatedDueDate = { value: v.estimatedDueDate };
      e.pickedUpAt = { value: v.pickedUpAt };
      e.canceledAt = { value: v.canceledAt };
      e.needToSendReceipt = { value: v.needToSendReceipt, formValue: true };
      e._total = { value: v.payment?.total - v.refundedAmount, tableHeader: { title: "Amount (RM)" } };
      e.paymentMethod = { value: v.payment?.paymentMethod?.name, tableHeader: { title: "Payment Method" } };
      e._discount = { value: v.payment?.discount };
      e.isNotCompletedQc = { value: v.isNotCompletedQc };
      e.isNotCompletedPickup = { value: v.isNotCompletedPickup };
      e.receiptSentAt = { value: v.receiptSentAt };
      e.pickupMessageSentAt = { value: v.pickupMessageSentAt };
      e.promotionCode = { value: v.promotionCode, formValue: null };
      e.staff = { value: v.staff, formValue: null };
      e.customer = { value: v.customer, formValue: null };
      e.branch = { value: v.branch, formValue: null };
      e.historyKey = { value: v.historyKey, formValue: v.historyKey };
      e.encryptCode = { value: v.encryptCode };
      e.refundedAmount = { value: v.refundedAmount };
      e.refundedAt = { value: v.refundedAt };
      e.refundedRemark = { value: v.refundedRemark };
      e.shipment = {
        value: v.shipment,
        formValue: { address: "" } as Shipment,
      };
      e.orderItem = {
        value: v.orderItem,
        formValue: [{ itemCategory: null, serviceOption: [], remark: "", isExpress: false }],
      };
      e.payment = {
        value: v.payment,
        formValue: { paymentMethod: undefined, cashReceived: null, transactionId: null },
      };
      e.currentCollectService = { value: v.currentCollectService, formValue: [] };
      setupCUDTimestampEntites;
    },
    { hideAction: true }
  );

  const { data, status: fetchStatus } = getRedeemableService
    ? useGetFetch(() => `point-tracking/customer/redeemable-service/${props.form?.customer?.id}`)
    : { data: { value: [] }, status: { value: "" } };
  const pending = computed(() => fetchStatus.value == "pending");

  props.redeemableServicePending = pending;
  props.redeemableService = computed(() => {
    return [...(data.value ?? []), ...props?.form.currentCollectService];
  });

  props.isUnlockedLoyaltystamp = computed(() => {
    return props.form?.customer?.isMember || props.form?.customer?.isNewMember;
  });

  watchEffect(() => {
    if (!props.isUnlockedLoyaltystamp.value) props.form.currentCollectService = [];
  });

  const countServiceOption = computed(() =>
    _countBy(_flatten(props.form.orderItem?.map((x) => x.serviceOption)), (x) => x.id)
  );

  const processOrderItem = (redeemableService: { service: CoreOptions }[], disallowRedeem?: boolean) => {
    return (_orderBy(props.form.orderItem, (x) => _toNumber(x.no?.split("/")[0])) ?? [])?.map((x: OrderItem) => ({
      ...x,
      serviceOption: x.serviceOption?.map((y) => {
        const oiso = x?.orderItemServiceOption;
        let price = y.price;
        if (countServiceOption.value[y.id] > 1) {
          const bundlePrice = _orderBy(y.serviceOptionBundlePrice, (x) => x.quantity, "desc")?.find(
            (x) => x.quantity <= countServiceOption.value[y.id]
          );
          price = bundlePrice?.price ?? price;
        }

        const priceFoundInOISO = oiso?.find((z) => z?.serviceOption?.id == y.id);
        if (priceFoundInOISO) price = priceFoundInOISO.price;
        else if (!disallowRedeem) {
          const index = redeemableService.findIndex((x) => x.service.id == y?.service?.id);
          if (index > -1) {
            price = 0;
            redeemableService.splice(index, 1);
          }
        }
        return { ...y, price };
      }),
    }));
  };

  props.orderItemFormProcessed = computed(() => {
    const redeemableService = _cloneDeep((props.redeemableService.value as Array<{ service: CoreOptions }>) ?? []);

    return processOrderItem(redeemableService);
  });

  props.orderItemFormWithoutCurrentCollectProcessed = computed(() => {
    const redeemableService = _cloneDeep((data.value as Array<{ service: CoreOptions }>) ?? []);

    return processOrderItem(redeemableService, true);
  });

  // Count Amount ----------------------------------------------------------------

  props.membershipFee = v?.payment?.membershipFee ?? membershipFee ?? 10;
  props.shippingFee = computed(() => props.form?.shipment?.courier?.price);
  props.subtotal = computed(() => {
    if (_isNumber(v.payment?.total)) return v.payment?.total + v.payment?.discount;
    return (
      _sumBy<OrderItem>(props.orderItemFormProcessed.value, (x) => {
        const getExpressFee = (type?: number) =>
          type == 2 ? expressFees?.value?.expressFee2 : expressFees?.value?.expressFee1;
        const expressFee = _toNumber(
          getExpressFee(_maxBy(x.serviceOption, (y) => _toNumber(getExpressFee(y.expressType) ?? "10"))?.expressType) ??
            "10"
        );
        return _sumBy(x.serviceOption, (x) => x.price ?? 0) + (x.isExpress ? expressFee ?? 10 : 0);
      }) +
      (v?.payment?.membershipFee ?? (props?.form?.customer?.isNewMember ? +props.membershipFee : 0)) +
      (props?.form?.shipment?.courier?.price ?? 0)
    );
  });
  props.discount = computed(() => {
    if (props._discount) return props._discount;
    const promotion = props?.form?.promotionCode;
    if (promotion && promotion?.isPercentageMode) return (props.subtotal.value * +promotion?.percentage) / 100;
    if (promotion) return Math.min(+promotion?.amount, props.subtotal.value);
    return 0;
  });

  if (props.total == undefined)
    props.total = computed(() => {
      if (props._total) return props._total;
      return props.subtotal.value - props.discount.value;
    });

  // AFTER CREATE =================================================================================================

  props.orderItemProcessed = computed(() =>
    (props.orderItem ?? [])?.map((x: OrderItem) => ({
      ...x,
      serviceOption: x.serviceOption?.map((y) => {
        return {
          ...y,
          staffTask: _orderBy(x.staffTask, (x) => x.version, "desc")?.find((z) => z.serviceOption.id == y.id),
        };
      }),
    }))
  );

  return props;
}
