<template>
  <SettingSectionHeaderBar
    title="Role & Permission"
    :handleBack="props.handleBack"
    :width="1000"
  >
    <RoleForm :width="1000" />
  </SettingSectionHeaderBar>
  <SettingSectionBody path="role">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as RoleDTO).name"
        :caption="
          (item as RoleDTO)?.canAccessAdminPortal
            ? 'Allow to Access Admin Portal'
            : 'Disallow to Access Admin Portal'
        "
        :width="1000"
      >
        <RoleForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { RoleDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
