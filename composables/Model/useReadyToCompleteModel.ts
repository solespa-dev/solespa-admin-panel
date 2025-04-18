export type ReadyToCompleteEntities = BaseEntities & {
  no?: Entity<string>;
  order?: Entity<Order>;
  serviceOption?: Entity<ServiceOption>;
  staffTask?: Entity<StaffTask>;
  remark?: Entity<string>;
  service?: Entity<CoreOptions[]>;
  itemSubcategory?: Entity<CoreOptions | null>;
  isExpress?: Entity<boolean>;
  isNotCompleted?: Entity<boolean>;
  isTouchUpOverdue?: Entity<boolean>;
};

export default function (v: Record<string, any> = {}): Model<ReadyToCompleteEntities> {
  const props = useCoreModel<ReadyToCompleteEntities>("order-item/ready-to-complete", (e) => {
    setupBaseEntites(e, v);
    e.no = { value: v.no };
    e.order = { value: v.order };
    e.serviceOption = { value: v.serviceOption };
    e.staffTask = { value: v.staffTask };
    e.remark = { value: v.remark };
    e.service = { value: v.service };
    e.itemSubcategory = { value: v.itemSubcategory };
    e.isExpress = { value: v.isExpress };
    e.isNotCompleted = { value: v.isNotCompleted };
    e.isTouchUpOverdue = { value: v.isTouchUpOverdue };
  });

  return props;
}
