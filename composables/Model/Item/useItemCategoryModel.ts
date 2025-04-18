export type ItemCategoryEntities = BaseEntities &
  BaseItemEntities & {
    iconSrc?: Entity<string | null>;
    iconKey?: Entity<string | null>;
    newFile: Entity<File | null>;
    serviceCategory?: Entity<CoreOptions[] | null>;
  };

export default function (v: Record<string, any> = {}): Model<ItemCategoryEntities> {
  const props = useCoreModel<ItemCategoryEntities>("item-category", (e) => {
    e.iconSrc = {
      value: v.iconSrc,
      tableHeader: { title: "Icon", slotName: SlotName.IMAGE_CONTAINER },
    };
    setupBaseEntites(e, v);
    setupBaseItemEntites(e, v);
    e.iconKey = { value: v.iconKey, formValue: null };
    e.newFile = { value: null, formValue: null };
    e.serviceCategory = {
      value: v.serviceCategory,
      tableHeader: { title: "Service Category", slotName: SlotName.MULTIPLE },
    };
  });

  return props;
}
