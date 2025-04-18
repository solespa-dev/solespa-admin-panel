export type StaffAttendanceTypeEntities = BaseEntities &
  BaseItemEntities & {
    StaffAttendanceTypeId?: Entity<string>;
    address?: Entity<string>;
    phone?: Entity<string>;
    email?: Entity<string>;
  };

export default function (v: Record<string, any> = {}): Model<StaffAttendanceTypeEntities> {
  const props = useCoreModel<StaffAttendanceTypeEntities>("StaffAttendanceType", (e) => {
    setupBaseEntites(e, v);
    e.StaffAttendanceTypeId = { value: v.StaffAttendanceTypeId, tableHeader: { title: "StaffAttendanceType Id" }, formValue: "" };
    e.address = { value: v.address, tableHeader: { title: "Address" }, formValue: "" };
    e.phone = { value: v.phone, tableHeader: { title: "Phone" }, formValue: "" };
    e.email = { value: v.email, tableHeader: { title: "Email" }, formValue: "" };
    setupBaseItemEntites(e, v);
  });

  return props;
}
