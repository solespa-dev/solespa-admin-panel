<template>
  <v-img :src="data?.url" width="28px" height="28px"></v-img>
</template>
<script setup lang="ts">
const props = defineProps({ src: { type: String, required: true } });

const { findOne } = useObjectInfra();
const { data } = findOne(props.src);
</script>
