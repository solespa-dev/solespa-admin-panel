<template>
  <SettingSectionHeaderBar title="Courier" :handleBack :width="600">
    <CourierCompanyForm :width="600" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="courier-company">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as CourierCompanyDTO)?.name"
        :width="600"
      >
        <CourierCompanyForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { CourierCompanyDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
