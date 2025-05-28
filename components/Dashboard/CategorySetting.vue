<template>
  <CHForm local :ch-key="key" h-fit-content>
    <v-col cols="12">
      <CHInputAutocomplete
        v-model="dashboardCategories"
        label="Category"
        :use-options="useServiceOptions"
        :return-object="false"
        multiple
        clearable
      />
    </v-col>
  </CHForm>
</template>

<script lang="ts" setup>
const { key } = useForm({
  key: 'dashboard-category-setting',
  appearance: {
    header: { title: 'Category Setting', noTitlePrefix: true },
    footer: false,
  },
});

const dashboardCategories = useCookieState('dashboard-categories', []);
</script>

<style lang="scss" scoped></style>
