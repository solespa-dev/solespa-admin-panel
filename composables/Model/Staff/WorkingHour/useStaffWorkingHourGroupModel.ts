export type StaffWorkingHourGroupEntities = BaseEntities & BaseItemEntities & {};

export default function (v: Record<string, any> = {}): Model<StaffWorkingHourGroupEntities> {
  const props = useCoreModel<StaffWorkingHourGroupEntities>("staff-working-hour-group", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
  });

  return props;
}
