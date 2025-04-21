<template>
  <div class="d-flex flex-column flex-1 overflow-auto">
    <CHContainer class="c-section-body mt-1 py-0 pb-4" width-free>
      <slot :data></slot>
    </CHContainer>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({ path: { type: String, required: true } });

const reg = useRefreshState(props.path);
const { data } = useCachedGetFetch(props.path, {
  query: { limit: -1 },
  watch: [reg.state],
});
</script>

<style lang="scss" scoped>
.c-section-body {
  display: flex;
  width: 100%;
  gap: 10px;
  padding-bottom: 20px;
  flex-direction: column;
  @media screen and (min-width: $sm) {
    gap: 15px;
    padding-bottom: 36px;
    flex-direction: row;
  }
}
</style>
