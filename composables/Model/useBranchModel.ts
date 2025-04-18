export type BranchEntities = BaseEntities &
  BaseItemEntities & {
    address?: Entity<Address>;
    codePrefix?: Entity<string>;
    addressShort?: Entity<string>;
  };

export default function (v: Record<string, any> = {}): Model<BranchEntities> {
  const props = useCoreModel<BranchEntities>("branch", (e) => {
    setupBaseEntites(e, v);
    e.address = { value: v.address, formValue: {} };
    e.codePrefix = { value: v.codePrefix, formValue: "" };
    e.addressShort = { value: v.address?.shortAddress, tableHeader: { title: "Address" } };
    setupBaseItemEntites(e, v);
  });

  return props;
}
