<template>
  <SettingSectionHeaderBar title="Item Category" :handleBack :width="600">
    <ItemCategoryForm :width="600"/>
  </SettingSectionHeaderBar>
  <SettingSectionBody path="item-category">
    <template v-slot="{ data }">
      <SettingCard
        v-for="item in data"
        :label="(item as ItemCategoryDTO).name"
        :iconKey="(item as ItemCategoryDTO).iconKey"
        :width="600"
      >
        <ItemCategoryForm :item />
      </SettingCard>
    </template>
  </SettingSectionBody>
</template>

<script lang="ts" setup>
import type { ItemCategoryDTO } from '@stealzone/shared';

const props = defineProps({ handleBack: Function });
</script>
<style lang="scss" scoped></style>
