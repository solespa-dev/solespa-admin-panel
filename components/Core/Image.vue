<template>
  <CHDialog width="700">
    <template #activator="{ props: activator }">
      <CHObject v-bind="activator" :objectKey="image" hide-action touchless />
    </template>
    <div>
      <v-img :src="data.url"></v-img>
      <div class="d-flex gap-10 mt-4 overflow-x-auto mb-4">
        <div v-for="img in images" @click="currentFocus = img">
          <CHObject
            :objectKey="img"
            hide-action
            touchless
            style="height: 100px; width: 100px"
          />
        </div>
      </div>
    </div>
  </CHDialog>
</template>

<script lang="ts" setup>
const props = defineProps({ image: String, images: Array });
const currentFocus = ref();

const { findOne } = useObjectInfra();

const { data } = findOne(() => currentFocus.value, { watch: [currentFocus] });

onMounted(() => {
  currentFocus.value = props.image;
});
</script>

<style lang="scss" scoped></style>
