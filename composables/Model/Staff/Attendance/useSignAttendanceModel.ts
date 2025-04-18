export type StaffSignAttendanceEntities = BaseEntities & {
  email?: Entity<string>;
  password?: Entity<string>;
};

export default function (v: Record<string, any> = {}): Model<StaffSignAttendanceEntities> {
  const props = useCoreModel<StaffSignAttendanceEntities>("staff-attendance/sign", (e) => {
    setupBaseEntites(e, v);
    e.email = { value: v.email, formValue: "" };
    e.password = { value: v.password, formValue: "" };
  });

  return props;
}
