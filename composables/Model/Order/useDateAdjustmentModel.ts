export type DateAdjustmentEntities = BaseEntities & {
  day?: Entity<number>;
  date?: Entity<string | null>;
};

export default function (v: Record<string, any> = {}): Model<DateAdjustmentEntities> {
  const dayjs = useDayjs();
  const props = useCoreModel<DateAdjustmentEntities>("order-item/adjust-date", (e) => {
    setupBaseEntites(e, v);
    e.day = { value: v.day, formValue: 0 };
    e.date = { value: v.date, formValue: dayjs()?.format("YYYY-MM-DD") };
  });

  return props;
}
