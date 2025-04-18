export type ShipmentMessageEntities = BaseEntities & {
  date?: Entity<string | null>;
  fromTime?: Entity<string | null>;
  toTime?: Entity<string | null>;
  shipmentId?: Entity<number | null>;
};

export default function (v: Record<string, any> = {}): Model<ShipmentMessageEntities> {
  const props = useCoreModel<ShipmentMessageEntities>("shipment/send-message", (e) => {
    setupBaseEntites(e, v);
    e.date = { value: v.date, formValue: null };
    e.fromTime = { value: v.fromTime, formValue: null };
    e.toTime = { value: v.toTime, formValue: null };
    e.shipmentId = { value: v.shipmentId, formValue: null };
  });

  return props;
}
