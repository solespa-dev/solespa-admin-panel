export type StaffWorkingHourEntities = BaseEntities &
  BaseItemEntities & {
    days?: Entity<number[]>;
    startedAt?: Entity<string | null>;
    endedAt?: Entity<string | null>;
    staffWorkingHourGroup?: Entity<CoreOptions | null>;
  };

export default function (v: Record<string, any> = {}): Model<StaffWorkingHourEntities> {
  const props = useCoreModel<StaffWorkingHourEntities>("staff-working-hour", (e) => {
    setupBaseEntites(e, v);
    e.days = { value: v.days, tableHeader: { title: "Days" }, formValue: [] };
    e.startedAt = { value: v.startedAt, tableHeader: { title: "Started At" }, formValue: null };
    e.endedAt = { value: v.endedAt, tableHeader: { title: "Ended At" }, formValue: null };
    e.staffWorkingHourGroup = {
      value: v.staffWorkingHourGroup,
      tableHeader: { title: "Working Hour Group" },
      tableValue: "name",
      formValue: null,
    };
  });

  return props;
}
