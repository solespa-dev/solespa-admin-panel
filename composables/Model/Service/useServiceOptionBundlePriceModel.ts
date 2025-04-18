export type ServiceOptionBundlePriceEntities = BaseEntities &
  BaseItemEntities & {
    price?: Entity<number>;
    quantity?: Entity<number | null>;
    serviceOption?: Entity<CoreOptions[] | null>;
  };

export default function (v: Record<string, any> = {}): Model<ServiceOptionBundlePriceEntities> {
  const props = useCoreModel<ServiceOptionBundlePriceEntities>("service-option-bundle-price", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.price = { value: v.price, formValue: 0 };
    e.quantity = { value: v.quantity, formValue: null };
    e.serviceOption = { value: v.serviceOption, formValue: null };
  });

  return props;
}
