export type StaffTaskReassignEntities = BaseEntities & { 
  task?: Entity<CoreOptions | null>
  from?: Entity<CoreOptions | null>
  to?: Entity<CoreOptions | null> };

export default function (v: Record<string, any> = {}): Model<StaffTaskReassignEntities> {
  const props = useCoreModel<StaffTaskReassignEntities>("staff-task/reassign", (e) => {
    setupBaseEntites(e, v);
    e.task = { value: v.task, formValue: null };
    e.from = { value: v.from, formValue: null };
    e.to = { value: v.to, formValue: null };
  });

  return props;
}
