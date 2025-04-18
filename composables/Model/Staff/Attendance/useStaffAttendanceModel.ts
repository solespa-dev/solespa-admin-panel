export type StaffAttendanceEntities = BaseEntities &
  BaseItemEntities & {
    StaffAttendanceId?: Entity<string>;
    address?: Entity<string>;
    phone?: Entity<string>;
    email?: Entity<string>;
  };

export default function (v: Record<string, any> = {}): Model<StaffAttendanceEntities> {
  const props = useCoreModel<StaffAttendanceEntities>("StaffAttendance", (e) => {
    setupBaseEntites(e, v);
    e.StaffAttendanceId = { value: v.StaffAttendanceId, tableHeader: { title: "StaffAttendance Id" }, formValue: "" };
    e.address = { value: v.address, tableHeader: { title: "Address" }, formValue: "" };
    e.phone = { value: v.phone, tableHeader: { title: "Phone" }, formValue: "" };
    e.email = { value: v.email, tableHeader: { title: "Email" }, formValue: "" };
    setupBaseItemEntites(e, v);
  });

  return props;
}
