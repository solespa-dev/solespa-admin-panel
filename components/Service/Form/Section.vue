<template>
  <div
    class="c-section d-flex flex-md-row flex-column gap-10 align-md-center pb-3 cursor-pointer"
    @click="expand = !expand"
  >
    <div class="d-flex gap-8 align-center">
      <Icon
        name="material-symbols:keyboard-arrow-down-rounded"
        size="24"
        :class="{ rotate: expand }"
      >
      </Icon>
      <div class="text-body-1 font-weight-semibold text-no-wrap">
        {{ title }}
      </div>
    </div>
    <v-divider></v-divider>
    <div class="text-body-2 text-no-wrap">
      <slot name="header-append"></slot>
    </div>
  </div>
  <v-expand-transition>
    <v-row v-show="expand" dense>
      <slot></slot>
    </v-row>
  </v-expand-transition>
</template>

<script lang="ts" setup>
const props = defineProps({ title: String, defaultExpand: Boolean });
const expand = ref(props.defaultExpand ?? true);
</script>

<style lang="scss" scoped>
.rotate {
  transform: rotate(180deg);
  transition: transform 0.3s ease-in-out;
}

.c-section {
  hr {
    transition: all 0.3s ease-in-out;
  }
  .header-title {
    transition: all 0.3s ease-in-out;
    user-select: none;
  }
  &:hover {
    hr {
      border-color: $primary-color !important;
      border-width: 1px;
      opacity: 0.5;
    }
    .header-title {
      color: $primary-color;
    }
  }
  .header-append {
    font-size: 14px;
    white-space: nowrap;
  }
}
</style>
