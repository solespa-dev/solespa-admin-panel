<template>
  <CHCard>
    <v-card-text class="c-dialog-body">
      <div v-if="_isEmpty(props.items)" class="text-caption text-disabled">
        Empty
      </div>
      <div class="dialog-body" v-else>
        <div v-for="(item, i) in props.items" class="d-flex gap-5 text-caption">
          <div style="width: 20px">{{ i + 1 }}.</div>
          <div>
            #{{ item?.orderItem?.order?.no }} - {{ item?.orderItem?.no }}
          </div>
        </div>
      </div>
    </v-card-text>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-dialog-body {
  max-height: 400px;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ items: Array<StaffTask> });
</script>
