export type PaymentMethodEntities = BaseEntities &
  BaseItemEntities & {
    method: Entity<string | null>;
  };

export default function (v: Record<string, any> = {}): Model<PaymentMethodEntities> {
  const props = useCoreModel<PaymentMethodEntities>("payment-method", (e) => {
    setupBaseEntites(e, v);
    e.method = { value: v.method, formValue: null };
    setupBaseItemEntites(e, v);
  });

  return props;
}
