<template>
  <div
    class="d-flex gap-8 flex-wrap mb-4"
    v-if="dashboardCategories.length > 0"
  >
    <CHCard
      v-for="service in services"
      :class="[
        'px-3 py-1 text-caption d-flex gap-8',
        { 'bg-primary': value.includes(service.id!) },
      ]"
      :key="service.id"
      @click="handleSelect(service.id)"
    >
      <div>{{ service.name }}</div>
      <div>-</div>
      <div class="font-weight-semibold">{{ service.total }}</div>
    </CHCard>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  branchId: Number,
  status: String as PropType<'pending' | 'progress'>,
  items: Array,
});

const value = defineModel<number[]>({ default: [] });

const handleSelect = (id?: number) => {
  if (id == undefined) return;
  if (value.value.includes(id)) value.value = value.value.filter(x => x != id);
  else value.value = [...value.value, id];
};

const dashboardCategories = useCookieState('dashboard-categories', []);

const { data: _services } = await useServiceOptions();

const services = computed(() => {
  const arr = [];
  const serviceIds = props.items?.map(x => x.serviceIds).flat(1);
  for (const item of _services.value) {
    if (!dashboardCategories.value.includes(item.id)) continue;
    const total = _countBy(serviceIds, x => x == item.id).true;
    if (total == 0 || total == undefined) continue;
    arr.push({
      id: item.id,
      name: item?.optionName,
      total: _countBy(serviceIds, x => x == item.id).true,
    });
  }
  return _orderBy(arr, 'total', 'desc');
});
</script>

<style lang="scss" scoped></style>
