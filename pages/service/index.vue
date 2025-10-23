<template>
  <CHCard width-free class="h-100 d-flex flex-column overflow-hidden">
    <CHContainer
      width-free
      class="d-flex justify-space-between"
      v-if="!smAndDown"
    >
      <h2 class="font-weight-semibold">Service</h2>
    </CHContainer>
    <div class="c-service flex-1">
      <CHContainer
        :class="[smAndDown ? 'mt-4 px-0' : 'pr-0']"
        style="width: fit-content"
      >
        <ServiceVerticalList
          v-model="selectedIndex"
          :items="sortedItemCategory"
        />
      </CHContainer>
      <ServiceHorizontalList :selectedItem="selectedItem">
      </ServiceHorizontalList>
    </div>
  </CHCard>
  <CHDialog variant="right-drawer" v-model="subPage" width="1000">
    <CHCard class="mr-4">
      <ServiceForm style="height: 95vh" />
    </CHCard>
  </CHDialog>
</template>
<style lang="scss" scoped>
.c-service {
  display: flex;
  height: 100%;
  overflow: hidden;
  flex-direction: column;
  @media screen and (min-width: $sm) {
    flex-direction: row;
  }
}
</style>
<script lang="ts" setup>
useHead({ title: 'Service' });

const { pKey, subPage } = usePage({ key: 'service' });

const { smAndDown } = useMediaQuery();
const reg = useRefreshState(['item-category', 'service-category', 'service']);
const { data, refresh } = useCachedGetFetch<Array<any>>(`/item-category`, {
  watch: [reg.state],
});

const sortedItemCategory = computed(() =>
  _orderBy(data.value ?? [], x => x?.name, 'desc')
);

const selectedIndex = ref(0);
const selectedItem = computed(
  () => ((sortedItemCategory.value as Array<any>) ?? [])[selectedIndex.value]
);
</script>
