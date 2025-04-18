export type StaffPortalEntities = BaseEntities &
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
    branch?: Entity<CoreOptions | null>;
    role?: Entity<CoreOptions | null>;
    staffWorkingHourGroup?: Entity<CoreOptions | null>;
    specialisedService?: Entity<CoreOptions[] | null>;
    offdays: Entity<number[]>;
  };

export default function (v: Record<string, any> = {}, key: string = "staff/profile"): Model<StaffPortalEntities> {
  const props = useCoreModel<StaffPortalEntities>(key, (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.iconKey = { value: v.iconKey, formValue: null };
    e.newFile = { value: null, formValue: null };
    e.password = { value: v.password };
    e.person = { value: v.person, formValue: { address: {} } };
    e.phone = { value: v.person?.phone, tableHeader: { title: "Phone" } };
    e.fullPhone = { value: v.person?.fullPhone, tableHeader: { title: "Full Phone" } };
    e.email = { value: v.person?.email, tableHeader: { title: "Email" } };
    e.leaveLimit = { value: v.leaveLimit };
    e.branch = { value: v.branch };
    e.role = { value: v.role };
    e.staffWorkingHourGroup = { value: v.staffWorkingHourGroup };
    e.specialisedService = { value: v.specialisedService };
    e.offdays = { value: v.offdays };
    e.onlySpecialisedService = { value: v.onlySpecialisedService };
  });

  return props;
}
