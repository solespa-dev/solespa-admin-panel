export type StaffTaskEntities = BaseEntities &
  BaseItemEntities & {
    estStartedAt?: Entity<Date>;
    estEndedAt?: Entity<Date>;
    duration?: Entity<number>;
    completedAt?: Entity<Date>;
    checkedAt?: Entity<Date>;
    isExpress?: Entity<boolean>;
    isRedoTask?: Entity<boolean>;
    isApproved?: Entity<boolean>;
    orderItem?: Entity<CoreOptions>;
    serviceOption?: Entity<CoreOptions>;
    staff?: Entity<CoreOptions>;
  };

export default function (v: Record<string, any> = {}): Model<StaffTaskEntities> {
  const props = useCoreModel<StaffTaskEntities>("staff-task", (e) => {
    setupBaseEntites(e, v);
    e.estStartedAt = { value: v.estStartedAt };
    e.estEndedAt = { value: v.estEndedAt };
    e.duration = { value: v.duration };
    e.completedAt = { value: v.completedAt };
    e.checkedAt = { value: v.checkedAt };
    e.isExpress = { value: v.isExpress };
    e.isRedoTask = { value: v.isRedoTask };
    e.isApproved = { value: v.isApproved };
    e.orderItem = { value: v.orderItem };
    e.serviceOption = { value: v.serviceOption };
    e.staff = { value: v.staff };
  });

  return props;
}
