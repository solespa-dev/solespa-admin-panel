<template>
  <div class="rack w-100">
    <div class="c-pillar">
      <div class="pillar"></div>
    </div>
    <div class="c-row">
      <div
        class="row"
        v-for="(row, i) in sortedRows"
        :key="row.id ?? row.tempId"
      >
        <div class="d-flex align-center my-2">
          <div class="row-base" style="max-width: 10px"></div>
          <CoreChip
            v-for="s in row.statusAccepted"
            :type="orderItemConvertor(s).type"
            small
          >
            {{ orderItemConvertor(s).value }}
          </CoreChip>
          <div class="row-base"></div>
        </div>
        <div class="d-flex">
          <div
            class="font-weight-semibold px-4 d-flex align-center justify-center flex-column"
            style="margin-bottom: 22px"
          >
            <div>{{ row.name ?? indexToLetter(i) }}.</div>
            <slot name="label" :row :index="i" :label="indexToLetter(i)"></slot>
          </div>
          <div class="flex-1 overflow-hidden">
            <slot name="row" :row :index="i" :label="indexToLetter(i)"></slot>
            <div class="c-capacity" v-if="!$slots.row">
              <div
                v-for="item in groupedItems[row?.id ?? ''] ?? []"
                class="capacity"
              >
                <v-tooltip
                  :text="`#${item.order?.no} ${item.no} (Arranged By: ${item?.arrangedBy?.name ?? '-'})`"
                >
                  <template v-slot:activator="{ props }">
                    <div v-bind="props">
                      <CHObject
                        :objectKey="item.mainImageKeys[0]"
                        hide-action
                      ></CHObject>
                    </div>
                  </template>
                </v-tooltip>
              </div>
              <div
                v-for="cap in Math.max(
                  (row.capacity == -1 ? 20 : row.capacity) -
                    (groupedItems[row?.id ?? '']?.length ?? 0),
                  0
                )"
                class="capacity"
              >
                <slot name="capacity"></slot>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row" style="min-height: unset">
        <div class="row-base"></div>
        <slot name="top"></slot>
      </div>
    </div>
    <div class="c-pillar">
      <div class="pillar"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { OrderItemDTO, RackDTO, RackRowDTO } from '@stealzone/shared';

const props = defineProps({
  rack: { type: Object as PropType<RackDTO>, default: {} },
  rows: Array as PropType<(RackRowDTO & { tempId?: number })[]>,
  items: { type: Array as PropType<OrderItemDTO[]>, default: [] },
  default: [],
});

const { orderItemConvertor } = useStatus();

const groupedItems = computed(() => _groupBy(props.items, x => x.rackRow?.id));

const sortedRows = computed(() => {
  const arr = [...(props.rows ?? [])];
  arr.sort((a, b) => {
    const numA = parseInt(a?.name?.match(/\d+/)?.[0] ?? '', 10);
    const numB = parseInt(b?.name?.match(/\d+/)?.[0] ?? '', 10);
    return numA - numB;
  });
  return arr;
});

const indexToLetter = (index: number): string => {
  return `${props.rack.prefix ?? ''}${index + 1}`;
};
</script>

<style lang="scss" scoped>
.rack {
  display: flex;
  @media screen and (min-width: $sm) {
    min-width: 480px;
  }

  .pillar {
    width: 10px;
    height: 100%;
    border-radius: 2px;
    border: 2px solid $grey-dark-color;
  }
  .c-row {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 20px 0;
    .row {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      .c-capacity {
        display: grid;
        grid-template-columns: repeat(auto-fill, 45px);
        gap: 0;
        overflow-x: auto;
        .capacity {
          width: 45px;
          height: 45px;
          border: 1px solid $grey-color;
        }
      }
      .row-base {
        width: 100%;
        height: 10px;
        border-top: 2px solid $grey-dark-color;
        border-bottom: 2px solid $grey-dark-color;
      }
    }
  }
}
</style>
