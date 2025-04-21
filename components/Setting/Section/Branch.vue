<template>
  <SettingSectionHeaderBar title="Branch" :handleBack :width="600">
    <BranchForm :width="600" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="branch">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as BranchDTO)?.name"
        :caption="(item as BranchDTO)?.address.shortAddress"
        :width="600"
      >
        <BranchForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { BranchDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>

<style lang="scss" scoped></style>
