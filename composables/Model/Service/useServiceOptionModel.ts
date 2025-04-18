export type ServiceOptionEntities = BaseEntities &
  BaseItemEntities & {
    price?: Entity<number>;
    serviceOptionBundlePrice?: Entity<{ quantity: number; price: number }[]>;
    duration?: Entity<number>;
    intervalTime?: Entity<number>;
    expressible?: Entity<boolean>;
    expressType?: Entity<number>;
  };

export default function (v: Record<string, any> = {}): Model<ServiceOptionEntities> {
  const props = useCoreModel<ServiceOptionEntities>("service-option", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.price = { value: v.price, tableHeader: { title: "Price" }, formValue: 0 };
    e.serviceOptionBundlePrice = {
      value: v.serviceOptionBundlePrice,
      tableHeader: { title: "Bundle Price" },
      formValue: [],
    };
    e.duration = { value: v.duration, tableHeader: { title: "Duration" }, formValue: 0 };
    e.intervalTime = { value: v.intervalTime, tableHeader: { title: "Interval Time" }, formValue: 0 };
    e.expressible = { value: v.expressible, tableHeader: { title: "Expressible" }, formValue: false };
    e.expressType = { value: v.expressType, formValue: 1 };
  });

  return props;
}
