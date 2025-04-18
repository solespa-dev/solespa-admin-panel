export type ExpressPriceEntities = BaseEntities & BaseItemEntities & { expressFee1: Entity<number | null>; expressFee2: Entity<number | null> };

export default function (v: Record<string, any> = {}): Model<ExpressPriceEntities> {
  const props = useCoreModel<ExpressPriceEntities>("configuration/express-price", (e) => {
    e.id = { value: v.id, formValue: null };
    e.expressFee1 = { value: v.expressFee1, formValue: null };
    e.expressFee2 = { value: v.expressFee2, formValue: null };
  });

  return props;
}
