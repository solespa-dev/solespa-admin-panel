export type CourierEntities = BaseEntities &
  BaseItemEntities & {
    price: Entity<number | null>;
  };

export default function (v: Record<string, any> = {}): Model<CourierEntities> {
  const props = useCoreModel<CourierEntities>("courier", (e) => {
    setupBaseEntites(e, v);
    e.price = { value: v.price, formValue: 0 };
    setupBaseItemEntites(e, v);
  });

  return props;
}
