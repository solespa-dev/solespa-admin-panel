export type CustomerEntities = BaseEntities &
  BaseItemEntities & {
    person?: Entity<Person>;
    countryCode?: Entity<string>;
    phone?: Entity<string>;
    fullPhone?: Entity<string>;
    email?: Entity<string>;
    isMember?: Entity<boolean>;
    isNewMember?: Entity<boolean>;
    isTemp?: Entity<boolean>;
    order?: Entity<Array<Order>>;
  };

export default function (v: Record<string, any> = {}): Model<CustomerEntities> {
  const props = useCoreModel<CustomerEntities>("customer", (e) => {
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.person = {
      value: {
        ...v.person,
        countryCode: v.person?.countryCode ?? "+60",
        address: v.person?.address ?? { shortAddress: "" },
      },
      formValue: { address: { shortAddress: "" } },
    };
    e.countryCode = { value: v.person?.countryCode, tableHeader: { title: "Code" } };
    e.phone = { value: v.person?.phone, tableHeader: { title: "Phone" } };
    e.fullPhone = { value: v.person?.fullPhone, tableHeader: { title: "Full Phone" } };
    e.email = { value: v.person?.email, tableHeader: { title: "Email" } };
    e.isMember = {
      value: v.isMember,
      tableHeader: { title: "Membership", slotName: SlotName.TRUE_FALSE },
      formValue: false,
    };
    e.isTemp = { value: v.isTemp, formValue: false };
    e.isNewMember = { value: v.isNewMember, formValue: false };
    e.order = { value: v.order };
  });

  props.totalSpent = computed(() => _sumBy(props.order as Order[], (x) => x.total));

  return props;
}
