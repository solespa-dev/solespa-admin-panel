<template>
  <div class="header">
    <CHDialog width="700">
      <template #activator="{ props: activator }">
        <div
          class="action font-weight-semibold text-body-1"
          v-ripple
          v-bind="activator"
        >
          {{ props.serviceCategory.name }}
          <div class="icon">
            <Icon size="14" name="material-symbols:edit-outline-rounded"></Icon>
          </div>
        </div>
      </template>
      <ServiceCategoryForm
        :item="{
          ...props.serviceCategory,
          itemCategory: { id: props.itemCategory.id },
        }"
      />
    </CHDialog>
    <div class="d-flex gap-8 pr-2">
      <span class="body-2">Selection Limit:</span>
      <span class="title-4">
        {{
          props.serviceCategory?.allowMultiple
            ? '-'
            : props.serviceCategory?.maxSelection
        }}
      </span>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.header {
  padding: 12px 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .action {
    display: flex;
    gap: 5px;
    align-items: center;
    padding: 2px 12px;
    border-radius: 150px;
    user-select: none;
    cursor: pointer;
    .icon {
      display: flex;
      justify-content: center;
      font-size: unset;
    }
  }
}
</style>
<script setup>
const props = defineProps({ serviceCategory: Object, itemCategory: Object });
</script>
