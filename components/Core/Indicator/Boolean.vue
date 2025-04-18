<template>
  <v-icon :color="props.value ? 'success' : 'error'" size="18">
    mdi-{{ props.value ? "check" : "close" }}
  </v-icon>
</template>
<script lang="ts" setup>
const props = defineProps({ value: Boolean });
</script>
