<template>
  <div class="c-index-layout">
    <div class="c-item-category">
      <CHButtonConfirm
        v-for="item in itemCategoryOption"
        title="Confirm Change Item Category"
        @confirm="emits('confirm', item)"
        :disabled="coi.itemCategory.id == item.id"
      >
        <template #activator="{ props: activator }">
          <div
            :class="[
              'item-category',
              {
                'item-category-active': coi.itemCategory.id == item.id,
                'cursor-pointer': coi.itemCategory.id != item.id,
              },
            ]"
            v-bind="coi.edited ? activator : undefined"
            @click.stop="coi.edited ? undefined : handleSelect(item.id!)"
          >
            <POSServiceTabIcon v-if="item.iconKey" :src="item.iconKey" />
            <div class="body-2">{{ item.name }}</div>
          </div>
        </template>

        <div class="text-justify">
          Are you sure you want to change to this item category?
          <b>
            All the service selected for this item will be reset. This action
            cannot be undone </b
          >.
        </div>
      </CHButtonConfirm>
    </div>
    <div class="c-index">
      <div
        :class="['btn-index index', { 'index-selected': index === i }]"
        v-for="(item, i) in order.orderItem"
        :key="`orderItem#${i}`"
        @click="index = i"
      >
        <h3 class="font-weight-semibold">{{ i + 1 }}</h3>

        <CHDialog v-if="order.orderItem?.length > 1">
          <template #activator="{ props: activator }">
            <div
              class="pos-service-btn-remove"
              v-bind="coi.edited ? activator : undefined"
              @click.stop="coi.edited ? undefined : handleRemoveOrderItem(i)"
            >
              <Icon name="material-symbols:remove-rounded" size="16"></Icon>
            </div>
          </template>
          <CHCardConfirmation @confirm="handleRemoveOrderItem(i)">
            <h2 class="font-weight-semibold mb-3">Remove Item ({{ i + 1 }})</h2>
            <p>
              Are you sure you want to delete this item? This action cannot be
              undone.
            </p>
          </CHCardConfirmation>
        </CHDialog>
      </div>
      <div class="btn-index add" @click="handleAddOrderItem">
        <Icon
          name="material-symbols:add-rounded"
          size="28"
          class="text-black"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';

const emits = defineEmits(['confirm']);

const {
  index,
  order,
  addOrderItem,
  currentOrderItem: coi,
  itemCategoryOption,
} = usePOS();

const stack = useStackState();

const handleRemoveOrderItem = (i: number) => {
  order.value.orderItem.splice(i, 1);
  if (
    (i === index.value && index.value - 1 >= 0) ||
    index.value > order.value.orderItem.length - 1
  )
    index.value--;
  stack.pop();
};

const handleAddOrderItem = () => {
  addOrderItem();
  index.value = order.value.orderItem.length - 1;
};

const handleSelect = (id: number) => {
  order.value.orderItem[index.value].itemCategory = { id } as ItemCategoryDTO;
  coi.value.itemCategory = { id } as ItemCategoryDTO;
};
</script>

<style lang="scss" scoped>
.btn-size {
  min-width: 36px;
  max-width: 36px;
  min-height: 36px;
  max-height: 36px;
  @media screen and (min-width: $xs) {
    min-width: 42px;
    max-width: 42px;
    min-height: 42px;
    max-height: 42px;
  }
  @media screen and (min-width: $md) {
    min-width: 48px;
    max-width: 48px;
    min-height: 48px;
    max-height: 48px;
  }
  @media screen and (min-width: $lg) {
    min-width: 54px;
    max-width: 54px;
    min-height: 54px;
    max-height: 54px;
  }
  @media screen and (min-width: $xl) {
    min-width: 60px;
    max-width: 60px;
    min-height: 60px;
    max-height: 60px;
  }
}

.c-index-layout {
  display: flex;
  flex-direction: column;
  border-right: $grey-color 1px solid;
  height: 100%;
  overflow: hidden;
}
.c-item-category {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-bottom: $grey-color 1px solid;
  padding-top: 15px;
  padding-bottom: 15px;
  .item-category {
    @extend .btn-size;
    display: flex;
    overflow: hidden;
    flex-direction: column;
    align-items: center;
    .body-2 {
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }
  .item-category-active {
    filter: invert(16%) sepia(60%) saturate(5670%) hue-rotate(225deg)
      brightness(80%) contrast(82%);
    .body-2 {
      font-weight: 700 !important;
    }
  }
}
.c-index {
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  flex: 1;
  gap: 10px;
  width: 64px;
  padding-bottom: 15px;
  @media screen and (min-width: $xs) {
    gap: 12px;
    width: 68px;
  }
  @media screen and (min-width: $md) {
    gap: 14px;
    width: 80px;
  }
  @media screen and (min-width: $lg) {
    gap: 16px;
    width: 86px;
  }
  @media screen and (min-width: $xl) {
    gap: 18px;
    width: 92px;
  }
  .btn-index {
    @extend .btn-size;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: $grey-color;
    color: white;
    cursor: pointer;
  }
  .index {
    background-color: $grey-dark-color;
    position: relative;
    .pos-service-btn-remove {
      right: -7px;
      top: -7px;
    }
  }
  .index-selected {
    background-color: $primary-color;
  }
  .add {
  }
}
</style>
