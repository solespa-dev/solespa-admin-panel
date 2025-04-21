<template>
  <div class="c-horizontal-list">
    <div class="list-item" v-for="group in sortedList">
      <ServiceHorizontalListHeader
        :serviceCategory="group"
        :itemCategory="selectedItem"
      />
      <ServiceHorizontalListBody
        :service="group.service"
        :serviceCategory="group"
      />
    </div>
    <CHDialog width="700">
      <template #activator="{ props: activator }">
        <div class="list-item add-list" v-ripple v-bind="activator">
          <Icon name="material-symbols:add-2-rounded" size="18"></Icon>
          <div class="text-body-1 font-weight-semibold">
            New Service Category
          </div>
        </div>
      </template>
      <ServiceCategoryForm
        :item="{ itemCategory: { id: props.selectedItem?.id } }"
      />
    </CHDialog>
  </div>
</template>
<style lang="scss" scoped>
.c-horizontal-list {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: auto;
  gap: 15px;
  padding: 0 15px;
  padding-bottom: 20px;
  padding-top: 14px;
  outline: none;

  // flex-direction: column;
  @media screen and (min-width: $sm) {
    padding-top: 0;
  }
  .list-item {
    border-radius: 20px;
    background-color: $grey-color;
    min-width: 350px;
    padding-bottom: 20px;
    height: fit-content;
    min-height: 120px;
  }
  .add-list {
    height: fit-content;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding-bottom: 0;
    gap: 10px;
  }
}
</style>
<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';

const props = defineProps({
  selectedItem: Object as PropType<ItemCategoryDTO>,
});
const sortedList = computed(() =>
  _orderBy(props.selectedItem?.serviceCategory ?? [], x => x.priority, 'desc')
);
</script>
