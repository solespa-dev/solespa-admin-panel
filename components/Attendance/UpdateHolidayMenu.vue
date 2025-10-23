<template>
  <CHCard>
    <CHContainer>
      <CHInputSwitch
        v-model="value"
        label="Set as branch offday"
        density="compact"
        hide-details
        class="mr-3"
        @click="update"
      ></CHInputSwitch>
    </CHContainer>
  </CHCard>
</template>

<script lang="ts" setup>
const props = defineProps({ date: String, offdayId: Number, branchId: Number });

const value = ref(props.offdayId != undefined);

watch(
  () => props.offdayId,
  x => (value.value = x != undefined),
  { immediate: true }
);

const update = _debounce(async x => {
  if (!value.value) {
    await useDeleteFetch(`/branch-offday/${props.offdayId}`);
  } else {
    await usePostFetch(`/branch-offday`, {
      body: { branch: props.branchId, date: props.date },
    });
  }
}, 300);
</script>

<style lang="scss" scoped></style>
