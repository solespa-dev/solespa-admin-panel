<template>
  <div class="d-flex flex-column h-100">
    <div :class="['d-flex align-center gap-10 my-4', { 'mt-0': smAndDown }]">
      <CHInputSearch v-model="search" hide-details class="w-100" />

      <CHDialogButton text="Create" width="600">
        <PromotionCodeForm />
      </CHDialogButton>
    </div>
    <div class="h-100 d-flex flex-column gap-10 overflow-auto pb-6">
      <div v-for="(promotion, i) in data?.items" class="c-bar">
        <PromotionCodeBar :promotion="promotion">
          <PromotionCodeForm :item="promotion" />
        </PromotionCodeBar>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PromotionCodeDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const { pKey } = usePage('promotion-code');
const { data, refresh, search, page, limit } = useServerTable<PromotionCodeDTO>(
  pKey,
  pKey,
  { limit: 30 }
);
</script>
