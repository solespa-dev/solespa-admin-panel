export type OrderReportEntities = BaseEntities &
  BaseItemEntities & {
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
    status: Entity<{ value: string; type: string }>;
    currentCollectService: Entity<CoreOptions[]>;
    encryptCode: Entity<string>;
  };

export default function (
  v: Record<string, any> = {},
  membershipFee?: number | null,
  expressFees?: { value: { expressFee1: number; expressFee2: number } },
  getRedeemableService?: boolean
): Model<OrderReportEntities> {
  const props = useCoreModel<OrderReportEntities>(
    "order",
    (e) => {
      setupEntities(e, v, ["id"]);
      e.createdAt = {
        value: v.createdAt,
        tableHeader: { title: "Date", slotName: SlotName.DT_DISPLAYER },
      };
      e.no = { value: v.no, tableHeader: { title: "Order ID", slotName: SlotName.STRONG_VALUE } };
      e.quantity = { value: v.orderItem?.length ?? 0, tableHeader: { title: "Quantity" } };
      e.staffName = { value: v.staff?.name, tableHeader: { title: "Sold By" } };
      e.paymentMethod = { value: v.payment?.paymentMethod?.name, tableHeader: { title: "Payment Method" } };
      e._total = { value: v.payment?.total, tableHeader: { title: "Amount (RM)" } };
      // e.customerName = { value: v.customer?.name, tableHeader: { title: "Customer" } };
      e.paymentDiscount = { value: v.payment?.discount };
      e.estimatedDueDate = { value: v.estimatedDueDate };
      e.pickedUpAt = { value: v.pickedUpAt };
      e.canceledAt = { value: v.canceledAt };
      e.needToSendReceipt = { value: v.needToSendReceipt, formValue: true };
      e._discount = { value: v.payment?.discount };
      e.isNotCompletedQc = { value: v.isNotCompletedQc };
      e.isNotCompletedPickup = { value: v.isNotCompletedPickup };
      e.status = { value: getOrderStatus(v.status) };
      e.promotionCode = { value: v.promotionCode, formValue: null };
      e.staff = { value: v.staff, formValue: null };
      e.customer = { value: v.customer, formValue: null };
      e.branch = { value: v.branch, formValue: null };
      e.encryptCode = { value: v.encryptCode };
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

  watch(
    () => props.form.customer,
    (x) => {
      if (x == null || x == undefined) props.form.currentCollectService = [];
    }
  );

  const processOrderItem = (redeemableService: { service: CoreOptions }[], disallowRedeem?: boolean) =>
    (_orderBy(props.form.orderItem, (x) => _toNumber(x.no?.split("/")[0])) ?? [])?.map((x: OrderItem) => ({
      ...x,
      serviceOption: x.serviceOption?.map((y) => {
        let price = y.price;
        if (!disallowRedeem) {
          const index = redeemableService.findIndex((x) => x.service.id == y?.service?.id);
          if (index > -1) {
            price = 0;
            redeemableService.splice(index, 1);
          }
        }
        return { ...y, price };
      }),
    }));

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
  props.subtotal = computed(() => {
    if (v.payment) return v.payment?.total + v.payment.discount;
    return (
      _sumBy<OrderItem>(props.orderItemFormProcessed.value, (x) => {
        const getExpressFee = (type?: number) => (type == 2 ? expressFees?.value?.expressFee2 : expressFees?.value?.expressFee1);
        const expressFee = _toNumber(getExpressFee(_maxBy(x.serviceOption, (y) => _toNumber(getExpressFee(y.expressType) ?? "10"))?.expressType) ?? "10");
        return _sumBy(x.serviceOption, (x) => x.price ?? 0) + (x.isExpress ? expressFee ?? 10 : 0);
      }) + (props?.form?.customer?.isNewMember ? +props.membershipFee : 0)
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
        return { ...y, staffTask: _orderBy(x.staffTask, (x) => x.version, "desc")?.find((z) => z.serviceOption.id == y.id) };
      }),
    }))
  );

  return props;
}
