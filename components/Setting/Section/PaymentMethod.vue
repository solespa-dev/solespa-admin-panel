<template>
  <SettingSectionHeaderBar title="Payment Method" :handleBack :width="600">
    <PaymentMethodForm :width="600" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="payment-method">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as PaymentMethodDTO)?.name"
        :width="600"
      >
        <PaymentMethodForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { PaymentMethodDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
