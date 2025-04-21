<template>
  <CHContainer class="c-section-header-bar pt-0" width-free>
    <div class="d-flex gap-10 align-center overflow-hidden">
      <div v-if="props.handleBack">
        <v-btn icon flat size="24" @click="props.handleBack" variant="text">
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
      </div>
      <h3 class="font-weight-semibold">{{ props.title }}</h3>
    </div>
    <CHDialogButton icon="mdi-plus" text="Create" :width>
      <slot></slot>
    </CHDialogButton>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-section-header-bar {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  margin-top: 16px;
  @media screen and (min-width: $sm) {
    margin-top: 0;
  }
  .c-title {
    @extend .title-2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  title: String,
  handleBack: Function,
  width: Number,
});
</script>
