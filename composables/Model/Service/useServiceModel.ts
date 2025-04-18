export type ServiceEntities = BaseEntities &
  BaseItemEntities & {
    intervalTime?: Entity<number>;
    isOnHold?: Entity<boolean>;
    onHoldTime?: Entity<number>;
    priority?: Entity<number>;
    exptCompleteWithin?: Entity<number>;
    enableOption?: Entity<boolean>;
    isHighTask?: Entity<boolean>;
    serviceCategory?: Entity<CoreOptions | null>;
    serviceOption?: Entity<CoreOptions[] | null | {}>;
  };

export default function (v: Record<string, any> = {}): Model<ServiceEntities> {
  const props = useCoreModel<ServiceEntities>("service", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.intervalTime = { value: v.intervalTime, formValue: 0 };
    e.isOnHold = { value: v.isOnHold, formValue: false };
    e.onHoldTime = { value: v.onHoldTime, formValue: 0 };
    e.priority = { value: v.priority, formValue: 100 };
    e.exptCompleteWithin = { value: v.exptCompleteWithin, formValue: 5 };
    e.enableOption = { value: v.enableOption, formValue: false };
    e.isHighTask = { value: v.isHighTask, formValue: false };
    e.serviceCategory = {
      value: v.serviceCategory,
      tableHeader: { title: "Service Category" },
      tableValue: "name",
      formValue: null,
    };
    e.serviceOption = {
      value: v.serviceOption ? _orderBy(v.serviceOption, (x) => x?.name) : v.serviceOption,
      formValue: [useServiceOptionModel().form],
    };
  });

  return props;
}
