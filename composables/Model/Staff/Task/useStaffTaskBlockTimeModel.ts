export type ScheduleBlockTimeEntities = BaseEntities & {
  date: Entity<string | null>;
  startedAt: Entity<string | null>;
  endedAt: Entity<string | null>;
  staff?: Entity<CoreOptions | null>;
};

export default function (v: Record<string, any> = {}): Model<ScheduleBlockTimeEntities> {
  const dayjs = useDayjs();
  const props = useCoreModel<ScheduleBlockTimeEntities>("schedule-block-time", (e) => {
    setupBaseEntites(e, v);
    let date = null;
    if (v?.date) date = dayjs(v.date).format("YYYY-MM-DD");
    else if (v.startedAt) date = dayjs(v.startedAt).format("YYYY-MM-DD");

    e.date = { value: date, formValue: null };
    e.startedAt = { value: v?.startedAt ? dayjs(v.startedAt).format("HH:mm") : null, formValue: null };
    e.endedAt = { value: v?.endedAt ? dayjs(v.endedAt).format("HH:mm") : null, formValue: null };
    e.staff = { value: v?.staff, formValue: null };
  });

  return props;
}
