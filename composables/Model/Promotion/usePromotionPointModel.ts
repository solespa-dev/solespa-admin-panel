export type PromotionPointEntities = BaseEntities &
  BaseItemEntities & {
    promotionPointList?: Entity<PromotionPoint[]>;
    active?: Entity<boolean>;
  };

export default function (v: Record<string, any> = {}): Model<PromotionPointEntities> {
  const props = useCoreModel<PromotionPointEntities>("promotion-point", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.promotionPointList = {
      value: v.promotionPointList,
      formValue: [{ minSpend: undefined, service: null, priority: 0 }],
    };
    e.active = { value: v.active, formValue: false };
  });

  return props;
}
