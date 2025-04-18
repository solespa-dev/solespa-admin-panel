<template>
  <div class="milestone" :class="{ 'hide-date': props.hideDate }">
    <div class="date">
      <slot name="date-prepend"></slot>
      <div class="body-2" v-if="props.time">{{ $dayjs(props.time).format("DD.MM.YYYY") }}</div>
      <div class="body-2" v-if="props.time">{{ $dayjs(props.time).format("hh:mm a") }}</div>
    </div>
    <div class="c-indicator">
      <div :class="['c-point', props.position]">
        <div class="point"></div>
      </div>
    </div>
    <div class="content body-2">
      <div :class="['subtitle-2', `${props.titleColor}-status-text`]" style="line-height: unset">{{ props.title }}</div>
      <slot></slot>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.milestone {
  display: flex;
  gap: 5px;
  &:hover {
    .date {
      opacity: 1 !important;
    }
  }
  .date {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    padding: 5px 0;
    transition: opacity 0.3s;
    min-width: 50px;
    @media screen and (min-width: $xs) {
      min-width: 70px;
    }
    @media screen and (min-width: $md) {
      min-width: 75px;
    }
    @media screen and (min-width: $lg) {
      min-width: 80px;
    }
    @media screen and (min-width: $xl) {
      min-width: 90px;
    }
  }
  .c-indicator {
    position: relative;
    overflow: hidden;
    padding: 5px 0;
    .c-point {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 24px;
      min-width: 24px;
      &::after {
        content: "";
        height: 100%;
        width: 1px;
        background-color: black;
        position: absolute;
        top: 0;
      }
      .point {
        min-width: 8px;
        min-height: 8px;
        border-radius: 150%;
        background-color: black;
      }
    }
  }

  .top {
    &::after {
      top: 15px !important;
    }
  }
  .bottom {
    &::after {
      height: 15px !important;
    }
  }
  .content {
    padding: 5px 0;
  }
}
.hide-date {
  .date {
    .body-2 {
      opacity: 0.4;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  title: String,
  titleColor: String,
  position: { type: String as PropType<"middle" | "top" | "bottom">, default: "middle" },
  time: String,
  hideDate: Boolean,
});
</script>
