export type StaffPasswordEntities = BaseEntities & {
  newPassword?: Entity<string | null>;
  confirmPassword?: Entity<string | null>;
};

export default function (v: Record<string, any> = {}): Model<StaffPasswordEntities> {
  const props = useCoreModel<StaffPasswordEntities>("staff/change-password", (e) => {
    e.id = { value: v.id };
    e.newPassword = { value: v.newPassword, formValue: null };
    e.confirmPassword = { value: v.confirmPassword, formValue: null };
  });

  return props;
}
