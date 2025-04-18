export type StaffLeaveEntities = BaseEntities & {
  type?: Entity<string | null>;
  reason?: Entity<string>;
  date?: Entity<Date | null>;
  switchFrom?: Entity<Date | null>;
};

export default function (v: Record<string, any> = {}): Model<StaffLeaveEntities> {
  const props = useCoreModel<StaffLeaveEntities>("staff-leave/staff-portal", (e) => {
    setupBaseEntites(e, v);
    e.type = { value: v.type, formValue: null };
    e.reason = { value: v.reason, formValue: "" };
    e.date = { value: v.date, formValue: null };
    e.switchFrom = { value: v.switchFrom, formValue: null };
  });

  return props;
}
