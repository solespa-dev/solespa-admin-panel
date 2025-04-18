export type PerformanceCommisionEntities = BaseEntities &
  BaseItemEntities & {
    range?: Entity<string>;
    rangeFrom?: Entity<number>;
    rangeTo?: Entity<number>;
    commision?: Entity<number>;
    grade?: Entity<string>;
    position?: Entity<string>;
  };

export default function (v: Record<string, any> = {}): Model<PerformanceCommisionEntities> {
  const props = useCoreModel<PerformanceCommisionEntities>(
    "performance-commision",
    (e) => {
      setupBaseEntites(e, v);
      e.range = { value: `${v.rangeFrom} - ${v.rangeTo}`, tableHeader: { title: "Range" } };
      e.rangeFrom = { value: v.rangeFrom, formValue: 0 };
      e.rangeTo = { value: v.rangeTo, formValue: 0 };
      e.grade = { value: v.grade, formValue: "", tableHeader: { title: "Grade" } };
      e.position = { value: v.position, formValue: "", tableHeader: { title: "Position" } };
      e.commision = { value: v.commision, formValue: 0, tableHeader: { title: "Commission" } };
    },
    { hideAction: true }
  );

  return props;
}
