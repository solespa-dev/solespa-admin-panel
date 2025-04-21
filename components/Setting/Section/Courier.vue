<template>
  <SettingSectionHeaderBar title="Shipment Type" :handleBack :width="600">
    <CourierForm :width="600" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="courier">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as CourierDTO)?.name"
        :caption="toPriceString((item as CourierDTO)?.price)"
        :width="600"
      >
        <CourierForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { CourierDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
