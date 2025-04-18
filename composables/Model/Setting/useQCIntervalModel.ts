export type QCIntervalEntities = BaseEntities & BaseItemEntities & { value: Entity<number | null> };

export default function (v: Record<string, any> = {}): Model<QCIntervalEntities> {
  const props = useCoreModel<QCIntervalEntities>("configuration/qc-interval", (e) => {
    e.id = { value: v.id, formValue: null };
    e.value = { value: v.value, formValue: null };
  });

  return props;
}
