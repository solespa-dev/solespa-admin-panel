<template>
  <CHDialog :width="props.width">
    <template #activator="{ props: activator }">
      <div class="c-setting-card" v-bind="activator" v-ripple>
        <div class="prepend" v-if="image?.url">
          <v-img :src="image?.url" height="100%" width="100%" />
        </div>
        <div class="append">
          <div class="text-body-2 font-weight-semibold">{{ props.label }}</div>
          <div class="text-caption" v-if="props.caption">
            {{ props.caption }}
          </div>
        </div>
      </div>
    </template>
    <slot />
  </CHDialog>
</template>
<style lang="scss" scoped>
.c-setting-card {
  display: flex;
  padding: 12px 24px;
  border-radius: $primary-border-radius;
  background-color: $grey-color;
  min-height: 90px;
  align-items: center;
  gap: 24px;
  cursor: pointer;
  min-width: 160px;
  @media screen and (min-width: $xs) {
    min-width: 200px;
  }
  @media screen and (min-width: $md) {
    min-width: 240px;
  }
  @media screen and (min-width: $lg) {
    min-width: 280px;
  }
  @media screen and (min-width: $xl) {
    min-width: 320px;
  }
  .prepend {
    width: 80px;
    padding-left: 24px;
    padding-right: 12px;
  }
  .append {
    display: flex;
    flex-direction: column;

    .label {
      @extend .title-3;
    }
    .caption {
      display: flex;
      @extend .body-1;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  label: String,
  caption: String,
  iconKey: [String, null],
  width: Number,
});

const { findOne } = useObjectInfra();

const { data: image } = findOne(() => props.iconKey ?? '', {
  watch: [() => props.iconKey],
});
</script>
