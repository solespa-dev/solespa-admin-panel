<template>
  <div
    ref="itemRef"
    :class="['c-tab', { 'tab-active': props.active }]"
    :style="{ 'background-color': props.color }"
  >
    <div class="tab-body">
      <div class="d-flex justify-space-between w-100 align-center mb-2">
        <slot name="icon"></slot>
        <h3 class="font-weight-semibold">
          <slot name="number"></slot>
        </h3>
      </div>
      <div class="font-weight-semibold text-body-2">
        {{ props.title }}
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-tab {
  border-radius: $primary-border-radius;
  border-radius: $primary-border-radius;
  padding: 15px 20px;
  transition: 0.15s all;
  min-width: 90%;
  scroll-snap-align: center;
  margin-right: 0;
  @media screen and (min-width: $sm) {
    min-width: 190px;
    scroll-snap-align: unset;
    margin-right: 12px;
  }
  .subtitle-2 {
    text-align: end;
  }
  .tab-body {
    @media screen and (min-width: $sm) {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
  }
}
.tab-active {
  border: 3px solid rgba($color: #000000, $alpha: 0.15);
  @media screen and (min-width: $sm) {
    border: unset;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    margin-right: 0;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  number: Number,
  title: String,
  active: Boolean,
  color: String,
});
const emits = defineEmits(['focus']);

const { smAndDown } = useMediaQuery();

const itemRef = ref();
const observer = ref<IntersectionObserver>(
  new IntersectionObserver(
    x => {
      if (x[0].isIntersecting && smAndDown.value) emits('focus');
    },
    { threshold: 0.6 }
  )
);

onMounted(() => observer.value?.observe(itemRef.value));
onBeforeUnmount(() => observer.value?.unobserve(itemRef.value));
</script>
