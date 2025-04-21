<template>
  <SettingSectionHeaderBar
    title="Working Hour"
    :handleBack="props.handleBack"
    :width="1440"
  >
    <StaffWorkingHourGroupForm :width="1440" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="staff-working-hour-group">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as StaffWorkingHourGroupDTO).name"
        :width="1440"
      >
        <StaffWorkingHourGroupForm :item="item" />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { StaffWorkingHourGroupDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
