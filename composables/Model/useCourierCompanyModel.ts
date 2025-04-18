export type CourierCompanyEntities = BaseEntities & BaseItemEntities & {};

export default function (v: Record<string, any> = {}): Model<CourierCompanyEntities> {
  const props = useCoreModel<CourierCompanyEntities>("courier-company", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
  });

  return props;
}
