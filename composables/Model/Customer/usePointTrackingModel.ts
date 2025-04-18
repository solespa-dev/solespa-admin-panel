export type PointTrackingEntities = BaseEntities &
  BaseItemEntities & {
    PointTrackingId?: Entity<string>;
    address?: Entity<string>;
    phone?: Entity<string>;
    email?: Entity<string>;
  };

export default function (v: Record<string, any> = {}): Model<PointTrackingEntities> {
  const props = useCoreModel<PointTrackingEntities>("PointTracking", (e) => {
    setupBaseEntites(e, v);
    e.PointTrackingId = { value: v.PointTrackingId, tableHeader: { title: "PointTracking Id" }, formValue: "" };
    e.address = { value: v.address, tableHeader: { title: "Address" }, formValue: "" };
    e.phone = { value: v.phone, tableHeader: { title: "Phone" }, formValue: "" };
    e.email = { value: v.email, tableHeader: { title: "Email" }, formValue: "" };
    setupBaseItemEntites(e, v);
  });

  return props;
}
