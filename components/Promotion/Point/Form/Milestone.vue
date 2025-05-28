<template>
  <div class="c-milestone">
    <div class="d-flex gap-8 align-center mt-1 mb-3" style="height: fit-content">
      <div class="d-flex flex-column">
        <v-btn
          size="x-small"
          rounded="pill"
          @click="emits('up')"
          flat
          v-if="props.index !== 1"
          variant="text"
        >
          <v-icon size="16">mdi-chevron-up</v-icon>
        </v-btn>
        <v-btn
          size="x-small"
          rounded="pill"
          @click="emits('down')"
          flat
          v-if="!props.isLast"
          variant="text"
        >
          <v-icon size="16">mdi-chevron-down</v-icon>
        </v-btn>
      </div>
      <div :class="['index', { 'index-has-service': service }]">
        {{ props.index }}
      </div>

      <v-btn
        flat
        @click="emits('remove')"
        icon
        size="small"
        variant="text"
        color="error"
        v-if="mdAndDown"
      >
        <Icon name="material-symbols:delete-outline-rounded" size="24"></Icon>
      </v-btn>
    </div>
    <div class="d-flex gap-8 w-100">
      <v-row dense>
        <v-col cols="12" md="6">
          <CHInputText
            v-model="minSpend"
            number
            required
            prefix="RM"
            label="Min Spend"
            density="comfortable"
          />
        </v-col>
        <v-col cols="12" md="6">
          <CHInputAutocomplete
            v-model="service"
            :useOptions="useServiceOptions"
            clearable
            label="Reward"
            density="comfortable"
          />
        </v-col>
      </v-row>
    </div>

    <v-btn
      flat
      @click="emits('remove')"
      icon
      size="small"
      variant="text"
      color="error"
      class="mt-1"
      v-if="!mdAndDown"
    >
      <Icon name="material-symbols:delete-outline-rounded" size="24"></Icon>
    </v-btn>
  </div>
</template>
<style lang="scss" scoped>
.c-milestone {
  display: flex;
  flex-direction: column;
  @media screen and (min-width: $md) {
    flex-direction: row;
    gap: 36px;
  }
  .index {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: $primary-light-color;
    color: $primary-color;
    display: flex;
    align-items: center;
    justify-content: center;
    @extend .title-3;
  }
  .index-has-service {
    background-color: $primary-color;
    color: $primary-light-color;
  }
}
</style>
<script setup lang="ts">
import type { ServiceDTO } from '@stealzone/shared';

const props = defineProps({ index: Number, isLast: Boolean });
const minSpend = defineModel<number>('minSpend');
const service = defineModel<ServiceDTO>('service');
const emits = defineEmits(['up', 'down', 'remove']);

const { mdAndDown } = useMediaQuery();
</script>
