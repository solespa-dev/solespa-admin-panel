export type MembershipPriceEntities = BaseEntities & BaseItemEntities & { value: Entity<number | null> };

export default function (v: Record<string, any> = {}): Model<MembershipPriceEntities> {
  const props = useCoreModel<MembershipPriceEntities>("configuration/membership-price", (e) => {
    e.id = { value: v.id, formValue: null };
    e.value = { value: v.value, formValue: null };
  });

  return props;
}
