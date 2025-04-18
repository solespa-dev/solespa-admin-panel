export type OrderItemEntities = BaseEntities &
  BaseItemEntities & {
    remark?: Entity<string>;
    service?: Entity<CoreOptions[]>;
    itemSubcategory?: Entity<CoreOptions | null>;
    isExpress?: Entity<boolean>;
  };

export default function (v: Record<string, any> = {}): Model<OrderItemEntities> {
  const props = useCoreModel<OrderItemEntities>("order-item", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.remark = { value: v.remark, tableHeader: { title: "remark" }, formValue: "" };
    e.service = { value: v.service, tableHeader: { title: "service" }, formValue: [] };
    e.itemSubcategory = {
      value: v.itemSubcategory,
      tableHeader: { title: "itemSubcategory" },
      formValue: null,
    };
    e.isExpress = { value: v.isExpress, tableHeader: { title: "Express" }, formValue: false };
  });

  return props;
}
