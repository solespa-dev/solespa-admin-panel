export type ServiceCategoryEntities = BaseEntities &
  BaseItemEntities & {
    allowMultiple?: Entity<boolean>;
    maxSelection?: Entity<number>;
    itemCategory?: Entity<CoreOptions | null>;
    priority?: Entity<number>;
  };

export default function (v: Record<string, any> = {}): Model<ServiceCategoryEntities> {
  const props = useCoreModel<ServiceCategoryEntities>("service-category", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.allowMultiple = {
      value: v.allowMultiple,
      tableHeader: { title: "Limitation", slotName: SlotName.TRUE_FALSE },
      formValue: false,
    };
    e.priority = { value: v.priority, tableHeader: { title: "Priority" }, formValue: 0 };
    e.maxSelection = { value: v.maxSelection, tableHeader: { title: "Max Selection" }, formValue: 1 };
    e.itemCategory = { value: v.itemCategory, formValue: null };
  });

  return props;
}
