<template>
  <div :class="['c-promotion-point-bar', props.status]">
    <div class="prepend">
      <div
        :class="[
          'index text-body-1 font-weight-semibold',
          { 'index-has-service': props.service },
        ]"
      >
        {{ props.index }}
      </div>
      <div class="d-flex flex-column justify-center" style="height: 54px">
        <div class="min-spend text-body-2">
          Min Spend
          <span class="font-weight-semibold">RM {{ props.minSpend }}</span>
        </div>
        <div
          class="service"
          v-if="props.service && props.direction == 'vertical'"
        >
          {{ props.service }} x1
        </div>
      </div>
    </div>
    <div class="append" v-if="props.service && props.direction == 'horizontal'">
      <div class="service">{{ props.service }} x1</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
._padding {
  padding: 2px 8px;
  padding-left: 8px;
  @media screen and (min-width: $xs) {
    padding: 2px 9px;
    padding-left: 9px;
  }
  @media screen and (min-width: $md) {
    padding: 2px 10px;
    padding-left: 10px;
  }
  @media screen and (min-width: $lg) {
    padding: 3px 11px;
    padding-left: 11px;
  }
  @media screen and (min-width: $xl) {
    padding: 4px 12px;
    padding-left: 12px;
  }
}
.c-promotion-point-bar {
  display: flex;
  gap: 24px;
  justify-content: space-between;
  align-items: center;
  .prepend {
    display: flex;
    gap: 8px;
    align-items: center;
    @media screen and (min-width: $xs) {
      gap: 10px;
    }
    @media screen and (min-width: $md) {
      gap: 12px;
    }
    @media screen and (min-width: $lg) {
      gap: 14px;
    }
    @media screen and (min-width: $xl) {
      gap: 16px;
    }
    .index {
      border-radius: 50%;
      background-color: $primary-light-color;
      color: $primary-color;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 32px;
      max-width: 32px;
      min-height: 32px;
      max-height: 32px;
      @media screen and (min-width: $xs) {
        min-width: 34px;
        max-width: 34px;
        min-height: 34px;
        max-height: 34px;
      }
      @media screen and (min-width: $md) {
        min-width: 36px;
        max-width: 36px;
        min-height: 36px;
        max-height: 36px;
      }
      @media screen and (min-width: $lg) {
        min-width: 38px;
        max-width: 38px;
        min-height: 38px;
        max-height: 38px;
      }
      @media screen and (min-width: $xl) {
        min-width: 40px;
        max-width: 40px;
        min-height: 40px;
        max-height: 40px;
      }
    }
    .min-spend {
    }
    .index-has-service {
      background-color: $primary-color;
      color: $primary-light-color;
    }
  }

  .service {
    @extend .title-4;
    color: $primary-color;
  }
}

.past {
  @extend ._padding;
  border-radius: 50px;
  .index {
    background-color: $primary-light-color !important;
    color: $primary-color !important;
  }
  .min-spend {
    color: $grey-dark-color !important;
  }
  .service {
    color: $primary-light-color !important;
  }
}

.current {
  @extend ._padding;
  border-radius: 16px;
  background-color: $primary-light-color !important;
  .index {
    color: $primary-light-color !important;
    background-color: $primary-color !important;
  }
}

.future {
  @extend ._padding;
  border-radius: 50px;
  .index {
    background-color: $grey-color !important;
    color: black !important;
  }
}

.disabled {
  @extend ._padding;
  border-radius: 50px;
  .index {
    background-color: $grey-color !important ;
    color: $grey-dark-color !important;
  }
  .min-spend {
    color: $grey-dark-color;
  }
  .service {
    color: $primary-light-color;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  index: Number,
  minSpend: Number,
  service: String,
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal',
  },
  status: String as PropType<'past' | 'current' | 'future' | 'disabled'>,
  indexStatus: String,
});
</script>
