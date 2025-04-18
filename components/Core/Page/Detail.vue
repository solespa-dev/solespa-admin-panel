<template>
  <v-container fluid>
    <div class="page-header py-4 pl-3 pr-6 mb-3">
      <div class="d-flex align-center gap-10">
        <v-btn icon="mdi-arrow-left" variant="text" @click="$router.back()" />
        <b>
          {{ props.title }}
          <span class="item-name ml-2"><span class="mr-2">#</span>{{ item.name }}</span>
        </b>
      </div>
      <!-- <div><slot name="headerAction" /></div> -->
    </div>
    <div>
      <v-tabs v-model="tab">
        <v-tab value="dashboard">Dashboard</v-tab>
        <v-tab v-for="(t, index) in (tabs as Tab[])" :key="`tab#${index}`" :value="t.key">
          {{ t.title }}
        </v-tab>
      </v-tabs>
      <v-window v-model="tab">
        <v-window-item value="dashboard" class="pa-4">
          <slot name="dashboardTab" :item="item" />
        </v-window-item>
        <v-window-item
          v-for="(t, index) in (tabs as Tab[])"
          :key="`tabItem#${index}`"
          :value="t.key"
          class="pa-4"
        >
          <slot :name="`${t.key}Tab`" :item="item" />
        </v-window-item>
      </v-window>
    </div>
  </v-container>
</template>
<style lang="scss" scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 80px;
  background-color: white;
  border-radius: $primary-border-radius;
  b {
    font-size: 24px;
    .item-name {
      color: $grey-color;
    }
  }
}
</style>
<script setup lang="ts">
import type { Tab } from "../../../types";

const props = defineProps({
  title: String,
  tabs: { type: Array, default: [] },
  useModel: { type: Function, default: () => ({}) },
});
const tab = ref();
const item = ref<Record<string, any>>({ name: " " });
const router = useRouter();
const route = useRoute();

watch(tab, (n, o) => {
  if (n != o) getSetTabCache(undefined, true);
});

const getSetTabCache = (key?: string, withData: boolean = false): Record<string, any> => {
  if (key || route.query.cacheKey) {
    const data = { tab: tab.value };
    return addOrUpdatedSessionStorage(key ?? (route.query.cacheKey as string), {
      ...(withData ? { data } : {}),
      defaultData: data,
    });
  }
  return {};
};

const handleTabCache = () => {
  if (route.query?.cacheKey === undefined) {
    const cacheKey = useId();
    getSetTabCache(cacheKey);
    router.replace({ path: route.path, query: { ...route.query, cacheKey } });
  }
  tab.value = getSetTabCache()?.tab;
};

const removeCache = () => {
  if (route.query.cacheKey) window.sessionStorage.removeItem(route.query.cacheKey as string);
  window.removeEventListener("popstate", removeCache);
};

onBeforeMount(async () => {
  window.addEventListener("popstate", removeCache);
  handleTabCache();
  const { key } = (await props.useModel()) as Model;
  await useGetFetch(`/${key}/one/${route.params.id}`, {
    successHandler: (data) => {
      item.value = props.useModel(data) ?? {};
    },
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("popstate", removeCache);
});
</script>
