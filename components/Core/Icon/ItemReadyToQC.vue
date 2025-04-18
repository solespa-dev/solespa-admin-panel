<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 31 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15.5 3C7.25 3 0.5 9.75 0.5 18C0.5 26.25 7.25 33 15.5 33C23.75 33 30.5 26.25 30.5 18C30.5 9.75 23.75 3 15.5 3ZM15.5 30C8.885 30 3.5 24.615 3.5 18C3.5 11.385 8.885 6 15.5 6C22.115 6 27.5 11.385 27.5 18C27.5 24.615 22.115 30 15.5 30ZM22.385 11.37L12.5 21.255L8.615 17.385L6.5 19.5L12.5 25.5L24.5 13.5L22.385 11.37Z"
      fill="white"
    />
  </svg>
</template>

<script setup lang="ts">
const props = defineProps({ size: { default: 32, type: Number } });
</script>
