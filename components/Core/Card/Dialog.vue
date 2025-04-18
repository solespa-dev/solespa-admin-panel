<template>
  <v-card rounded="xl">
    <v-card-title class="title">
      <div></div>
      <div style="justify-self: center">{{ props.title }}</div>
      <div style="justify-self: end">
        <v-btn :size="smAndDown ? 22 : 28" color="white" icon @click="handleClose">
          <v-icon :size="smAndDown ? 16 : 20">mdi-close</v-icon>
        </v-btn>
      </div>
    </v-card-title>
    <v-card-text :class="['mt-3 mt-md-4 c-dialog-body px-4 px-md-8', { 'pa-0': props.noPadding }]">
      <div class="dialog-body">
        <slot name="body" />
      </div>
    </v-card-text>

    <v-card-actions v-if="$slots['actions']" class="px-4 px-md-8 pt-6 pb-md-8 d-flex justify-end w-100">
      <slot name="actions" />
    </v-card-actions>
  </v-card>
</template>
<style lang="scss" scoped>
.c-dialog-body {
  max-height: 80vh;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
  }
}

.title {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  min-height: 55px;
  background-color: $primary-bg-color;
  color: $primary-text-color;
  font-weight: bold;
  @extend .title-3;
  div {
    align-self: center;
  }
}
</style>
<script setup lang="ts">
import { useDisplay } from "vuetify/lib/framework.mjs";

const props = defineProps(["title", "close", "noPadding"]);
const emits = defineEmits(["close"]);

const { smAndDown } = useDisplay();

const handleClose = () => {
  if (_isFunction(props.close)) return props.close();
  popActiveQueue("dialog");
};
</script>
