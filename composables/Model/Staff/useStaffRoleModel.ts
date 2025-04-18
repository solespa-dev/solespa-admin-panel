export type RoleEntities = BaseEntities &
  BaseItemEntities & {
    canAccessAdminPortal?: Entity<boolean>;
    isQCMaster?: Entity<boolean>;
    adminAccessPermission?: Entity<string[]>;
    staffAccessPermission?: Entity<string[]>;
    involveAttendance: Entity<boolean>;
    involveSoldBy: Entity<boolean>;
    involveReporting: Entity<boolean>;
    permission?: Entity<any[] | null>;
  };

export default function (v: Record<string, any> = {}): Model<RoleEntities> {
  const adminAccessPermissionOptions = useAdminAccessPermissionOptions();
  const staffAccessPermissionOptions = useStaffAccessPermissionOptions();
  const props = useCoreModel<RoleEntities>("role", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.canAccessAdminPortal = { value: v.canAccessAdminPortal, formValue: false };
    e.isQCMaster = { value: v.isQCMaster, formValue: false };
    e.adminAccessPermission = {
      value: v.adminAccessPermission?.map((x) => adminAccessPermissionOptions.find((y) => x == y.id)),
      formValue: [],
    };
    e.staffAccessPermission = {
      value: v.staffAccessPermission?.map((x) => staffAccessPermissionOptions.find((y) => x == y.id)),
      formValue: [],
    };

    e.involveAttendance = { value: v.involveAttendance, formValue: true };
    e.involveSoldBy = { value: v.involveSoldBy, formValue: true };
    e.involveReporting = { value: v.involveReporting, formValue: true };
    e.permission = { value: v.permission };
  });

  return props;
}
