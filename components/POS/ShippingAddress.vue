<template>
  <CHCard class="h-100" style="overflow: auto">
    <div class="d-flex justify-space-between align-center my-8">
      <div style="width: 200px">
        <v-btn flat class="ml-4" rounded @click="handleBack" variant="text">
          <v-icon size="24">mdi-chevron-left</v-icon>
          <b v-if="!props.isMobile">Back</b>
        </v-btn>
      </div>
      <div class="title-1 w-100 justify-center d-flex">Shipping Info</div>
      <div style="width: 200px"></div>
    </div>

    <CHContainer class="d-flex flex-column pb-4 flex-1">
      <div class="h-100">
        <div class="title-3 my-1 ml-4">Shipping Address</div>
        <CHInputText
          v-model="address"
          placeholder=""
          hide-details
          class="mb-8"
        />
      </div>
      <div>
        <div class="d-flex justify-end align-end mt-4 mb-1">
          <CHButton
            style="height: 60px; min-width: 200px; border-radius: 150px"
            @click="handleSubmit"
          >
            Save
          </CHButton>
        </div>
      </div>
    </CHContainer>
  </CHCard>
</template>
<style lang="scss">
.v-label {
  opacity: 1;
}
.c-error-area {
  border-radius: $secondary-border-radius;
  background-color: $grey-color;
  height: 100%;
  min-height: 100px;
  min-width: min(400px, 100%);
  padding: 12px 20px;
  @extend .subtitle-1;
  color: $error-dark-color;
}
</style>
<script setup lang="ts">
const props = defineProps({
  item: Object,
  fixedFields: [Object, String],
  handleSubmit: Function,
  allowDelete: Boolean,
  hideMembership: Boolean,
  isMobile: Boolean,
});
const emits = defineEmits(['back', 'done']);
const address = defineModel('address', { default: '' });

const handleBack = () => emits('back');

const handleSubmit = async () => {
  emits('back');
};
</script>
