<template>
  <CoreDataBaseProviderPagination :useModel="props.useModel" :target="props.target" :fixedLimit="props?.hideDefaultFooter ? -1 : undefined">
    <template v-slot="{ item, refresh, model, search }">
      <CoreDataBaseLayoutManageable v-bind="props" @refresh="refresh">
        <template v-slot="{ action }">
          <slot name="middle" :search="search" :items="item.items" :itemsLength="item.length.value" :itemsPerPage="item.limit.value" />
          <div :class="['flex-1', props.tableClass]" style="overflow-y: auto">
            <CoreDataTable
              class="c-table"
              :headers="model.tableHeaders.value"
              :itemsLength="item.length.value"
              :items="item.items"
              :loading="item.loading"
              :page="item.page.value"
              :itemsPerPage="item.limit.value"
              @update:options="item.optionChanged"
              :action="action"
              @click:row="(x:any) => $emit('click:row', x)"
              style="border-radius: 0 !important"
              fixed-footer
              multi-sort
              hover
              :hide-default-footer="props.hideDefaultFooter"
              :clickable="props.clickable"
            >
              <template v-slot:headers="{ columns, isSorted, getSortIcon, toggleSort }">
                <tr class="c-header">
                  <template v-for="column in columns" :key="column.key">
                    <td class="white-space-nowrap">
                      <div class="d-flex align-center">
                        <b class="mr-2 cursor-pointer" @click="() => toggleSort(column)">{{ column.title }}</b>
                        <template v-if="isSorted(column)">
                          <v-icon :icon="getSortIcon(column)"></v-icon>
                        </template>
                        <!-- <v-icon icon="mdi-tune" size="18"></v-icon> -->
                      </div>
                    </td>
                  </template>
                </tr>
              </template>
              <template #update-form="{ item }">
                <slot name="update-form" :item="item" />
              </template>
              <template #other="{ item }">
                <slot name="other" :item="item" />
              </template>
              <template #tableChip="{ item }">
                <CoreChip :type="item?.type" style="width: fit-content"> {{ item?.value }} </CoreChip>
              </template>
            </CoreDataTable>
          </div>
        </template>
        <template v-if="$slots['create-form']" #create-form>
          <slot name="create-form" />
        </template>
      </CoreDataBaseLayoutManageable>
    </template>
  </CoreDataBaseProviderPagination>
</template>
<style lang="scss">
.c-table {
  border: none !important;
  .c-header {
    b {
      font-weight: 800;
      font-size: 16px;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ ...DataProps, tableClass: { default: "" } });
</script>
