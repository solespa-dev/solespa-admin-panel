export type ShipmentCompletedEntities = BaseEntities & {
  trackingNo: Entity<string>;
  address: Entity<string>;
  shippingFee: Entity<number>;
  shippedAt: Entity<Date>;
  estDeliveredAt: Entity<Date>;
  courierCompany: Entity<Date>;
  deliveredAt: Entity<Date>;
  abortedAt: Entity<Date>;
  order: Entity<Order>;
  courier: Entity<Courier>;
  status: Entity<string>;
};

export default function (v: Record<string, any> = {}): Model<ShipmentCompletedEntities> {
  const props = useCoreModel<ShipmentCompletedEntities>("shipment/delivered", (e) => {
    setupBaseEntites(e, v);
    e.trackingNo = { value: v.trackingNo };
    e.address = { value: v.address, formValue: "" };
    e.shippingFee = { value: v.shippingFee };
    e.shippedAt = { value: v.shippedAt };
    e.estDeliveredAt = { value: v.estDeliveredAt };
    e.courierCompany = { value: v.courierCompany };
    e.deliveredAt = { value: v.deliveredAt };
    e.abortedAt = { value: v.abortedAt };
    e.order = { value: v.order };
    e.courier = { value: v.courier };
    e.status = { value: v.status };
  });

  return props;
}
