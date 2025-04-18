<template>
  <div class="c-service-option">
    <CHContainer class="service-option ma-0" :style="{ maxHeight }" width-free>
      <div
        class="service"
        v-for="(category, i) in sortedCategory"
        :key="`category#${i}`"
      >
        <div class="d-flex gap-8 align-end justify-space-between">
          <div class="subtitle-1">{{ category.name }}</div>
          <div class="body-1" v-if="!category.allowMultiple">
            Limit: {{ category.maxSelection }}
          </div>
        </div>
        <!-- <v-slide-x-transition group> -->
        <POSServiceOptionBar
          v-for="(service, i) in _orderBy(
            category.service,
            x => x.priority,
            'desc'
          )"
          :key="`service#${i}`"
          :service="service"
          @toggleItem="x => toggleServiceOption({ ...x, category })"
          v-show="service?.active"
        />

        <!-- </v-slide-x-transition> -->
      </div>
    </CHContainer>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({ maxHeight: String });

const { currentOrderItem, toggleServiceOption } = usePOS();

const sortedCategory = computed(() =>
  _orderBy(currentOrderItem.value.serviceCategory, x => x.priority, 'desc')
);
</script>

<style lang="scss" scoped>
.c-service-option {
  width: 100%;
  height: 100%;
  overflow-x: auto;
  .service-option {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    height: 100%;
    width: fit-content;
    gap: 8px 4px;
    padding-top: 10px;
    @media screen and (min-width: $xs) {
      gap: 12px 8px;
    }
    @media screen and (min-width: $md) {
      gap: 16px 12px;
    }
    @media screen and (min-width: $lg) {
      gap: 20px 16px;
    }
    @media screen and (min-width: $xl) {
      gap: 24px 20px;
    }
    .service {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: fit-content;
      padding-bottom: 20px;
      padding-right: 15px;
    }
  }
}
</style>
