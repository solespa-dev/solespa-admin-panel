export type ReadyToQCEntities = BaseEntities & {
  no?: Entity<string>;
  order?: Entity<Order>;
  serviceOption?: Entity<ServiceOption>;
  staffTask?: Entity<StaffTask>;
  remark?: Entity<string>;
  service?: Entity<CoreOptions[]>;
  itemCategory?: Entity<CoreOptions | null>;
  isExpress?: Entity<boolean>;
  lastTouchedUpAt?: Entity<Date>;
};

export default function (v: Record<string, any> = {}): Model<ReadyToQCEntities> {
  const props = useCoreModel<ReadyToQCEntities>("order-item/ready-to-qc", (e) => {
    setupBaseEntites(e, v);
    e.no = { value: v.no };
    e.order = { value: v.order };
    e.serviceOption = { value: v.serviceOption };
    e.staffTask = { value: v.staffTask };
    e.remark = { value: v.remark };
    e.service = { value: v.service };
    e.itemCategory = { value: v.itemCategory };
    e.isExpress = { value: v.isExpress };
    e.lastTouchedUpAt = { value: v.lastTouchedUpAt };
  });

  return props;
}
