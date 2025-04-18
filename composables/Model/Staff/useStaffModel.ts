export type StaffEntities = BaseEntities &
  BaseItemEntities & {
    iconSrc?: Entity<string | null>;
    iconKey?: Entity<string | null>;
    newFile: Entity<File | null>;
    person?: Entity<Person>;
    phone?: Entity<string>;
    fullPhone?: Entity<string>;
    email?: Entity<string>;
    leaveLimit?: Entity<number>;
    password?: Entity<string | null>;
    onlySpecialisedService?: Entity<boolean>;
    highTaskLimit?: Entity<number>;
    validStartFrom?: Entity<Date | null>;
    validEndAt?: Entity<Date | null>;
    branch?: Entity<CoreOptions | null>;
    role?: Entity<CoreOptions | null>;
    staffWorkingHourGroup?: Entity<CoreOptions | null>;
    specialisedService?: Entity<CoreOptions[] | null>;
    offdays: Entity<number[]>;
  };

export default function (v: Record<string, any> = {}, key: string = "staff"): Model<StaffEntities> {
  const props = useCoreModel<StaffEntities>(key, (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.iconKey = { value: v.iconKey, formValue: null };
    e.newFile = { value: null, formValue: null };
    e.password = { value: v.password, formValue: null };
    e.person = { value: v.person, formValue: { address: {} } };
    e.phone = { value: v.person?.phone, tableHeader: { title: "Phone" } };
    e.fullPhone = { value: v.person?.fullPhone, tableHeader: { title: "Full Phone" } };
    e.email = { value: v.person?.email, tableHeader: { title: "Email" } };
    e.highTaskLimit = { value: v?.highTaskLimit, formValue: -1 };
    e.leaveLimit = { value: v.leaveLimit, formValue: 0 };
    e.branch = { value: v.branch, formValue: null };
    e.role = { value: v.role, formValue: null };
    e.validStartFrom = { value: v.validStartFrom, formValue: null };
    e.validEndAt = { value: v.validEndAt, formValue: null };
    e.staffWorkingHourGroup = { value: v.staffWorkingHourGroup, formValue: null };
    e.specialisedService = { value: v.specialisedService, formValue: [] };
    e.offdays = { value: v.offdays, formValue: [] };
    e.onlySpecialisedService = { value: v.onlySpecialisedService, formValue: false };
  });

  return props;
}
