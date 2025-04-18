export type OrderRefundEntities = BaseEntities & { refundedAmount?: Entity<number>; refundedRemark?: Entity<string> };

export default function (v: Record<string, any> = {}): Model<OrderRefundEntities> {
  const props = useCoreModel<OrderRefundEntities>("order/refund", (e) => {
    setupBaseEntites(e, v);
    e.refundedAmount = { value: v.refundedAmount, formValue: 0 };
    e.refundedRemark = { value: v.refundedRemark, formValue: "" };
  });

  return props;
}
