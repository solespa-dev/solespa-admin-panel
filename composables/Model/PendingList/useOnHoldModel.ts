export type OnholdEntities = BaseEntities & {
  estDueAt?: Entity<Date>;
  releasedAt?: Entity<Date>;
  orderItem?: Entity<OrderItem>;
  serviceOption?: Entity<ServiceOption>;
  image?: Entity<{ imageKey: string }>;
  photoPIC?: Entity<ServiceOption>;
  orderedAt?: Entity<Date>;
};

export default function (v: Record<string, any> = {}): Model<OnholdEntities> {
  const props = useCoreModel<OnholdEntities>("on-hold", (e) => {
    setupBaseEntites(e, v);
    e.estDueAt = { value: v.estDueAt };
    e.releasedAt = { value: v.releasedAt };
    e.orderItem = { value: v.orderItem };
    e.serviceOption = { value: v.serviceOption };
    e.image = { value: v.image };
    e.photoPIC = { value: v.photoPIC };
    e.orderedAt = { value: v.orderedAt };
  });

  return props;
}
