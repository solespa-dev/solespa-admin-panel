<template>
  <VitePwaManifest />
  <NuxtLayout>
    <v-app>
      <NuxtPage />
    </v-app>
    <CHSnackbar />
  </NuxtLayout>
</template>
<script setup lang="ts">
const config = useRuntimeConfig();
const reg = useRefreshState();
useSSESubscribe(({ data }) => reg.refresh(data));
useSSESubscribe(({ data }) => reg.refresh(data), {
  baseURL: (config.public.messageBaseURL as string) ?? '',
});
</script>

<style lang="scss"></style>
