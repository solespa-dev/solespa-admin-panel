export type PromotionCodeEntities = BaseEntities &
  BaseItemEntities & {
    code?: Entity<string>;
    amount?: Entity<number | null>;
    percentage?: Entity<number | null>;
    isPercentageMode?: Entity<boolean>;
    remark?: Entity<string>;
    service?: Entity<CoreOptions[] | null>;
  };

export default function (v: Record<string, any> = {}): Model<PromotionCodeEntities> {
  const props = useCoreModel<PromotionCodeEntities>("promotion-code", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.code = { value: v.code, formValue: "" };
    e.amount = { value: v.amount, formValue: null };
    e.percentage = { value: v.percentage, formValue: null };
    e.isPercentageMode = { value: v.isPercentageMode, formValue: true };
    e.remark = { value: v.remark, formValue: "" };
    e.service = { value: v.service, formValue: null };
  });

  return props;
}
