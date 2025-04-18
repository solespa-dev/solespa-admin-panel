<template>
  <div class="d-flex flex-column align-center">
    <v-icon
      v-if="props.percent > 0"
      color="success"
      :size="props.small ? 18 : 22"
      style="height: 3px; margin-top: 1px; margin-bottom: 2px"
    >
      mdi-chevron-up
    </v-icon>
    <div
      :class="[
        props.small ? 'title-4' : 'title-3',
        props.percent > 0 ? 'positive' : 'negative',
      ]"
    >
      {{ props.percent }} %
    </div>
    <v-icon
      v-if="!(props.percent > 0)"
      color="error"
      :size="props.small ? 18 : 22"
      style="height: 3px; margin-bottom: 3px"
      >mdi-chevron-down</v-icon
    >
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  percent: { type: Number, default: 0 },
  small: Boolean,
  positive: Boolean,
});
</script>

<style lang="scss" scoped>
.positive {
  color: $success-dark-color;
  white-space: nowrap;
}
.negative {
  color: $error-dark-color;
  white-space: nowrap;
}
</style>
