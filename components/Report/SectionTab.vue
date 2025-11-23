<template>
  <div class="c-tab">
    <div
      v-if="isAdmin"
      :class="['tab', { 'tab-active': value == 0 }]"
      @click="handleSelect(0)"
    >
      Sale
    </div>
    <div
      :class="['tab', { 'tab-active': value == 1 }]"
      @click="handleSelect(1)"
    >
      Performance
    </div>
    <div
      :class="['tab', { 'tab-active': value == 2 }]"
      @click="handleSelect(2)"
    >
      QC
    </div>
  </div>
</template>
<script setup lang="ts">
const value = defineModel('modelValue');

const router = useRouter();

const user = useUser();
const isAdmin = computed(() => user.value?.role?.reportPermission == 'A');

const handleSelect = (index: number) => {
  value.value = index;
  router.push('#' + index);
};

onBeforeMount(() => {
  const hash = window.location.hash;
  if (hash) value.value = parseInt(hash.replace('#', ''));
});
</script>

<style lang="scss" scoped>
.c-tab {
  display: flex;
  width: fit-content;
  border-top-left-radius: $primary-border-radius;
  border-top-right-radius: $primary-border-radius;
  background-color: $primary-light-color;
  .tab {
    @extend .title-3;
    color: $primary-color;
    flex: 1;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.3s;
    cursor: pointer;
    border-top-left-radius: $primary-border-radius;
    border-top-right-radius: $primary-border-radius;
    min-width: 100px;
    @media screen and (min-width: $xs) {
      min-width: 125px;
    }
    @media screen and (min-width: $sm) {
      min-width: 240px;
    }
    @media screen and (min-width: $md) {
      min-width: 300px;
    }
  }
  .tab-active {
    background-color: white;
  }
}
</style>
