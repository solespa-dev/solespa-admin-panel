<template>
  <CHContainer
    :class="[
      'c-person-bar py-0',
      {
        active: props.active,
        'person-inactive': props.personInactive,
      },
    ]"
    v-ripple
    @click="$emit('view')"
    width-free
  >
    <div class="person-bar">
      <div class="c-prepend">
        <div class="c-identify mb-1">
          <h3 class="font-weight-semibold">{{ person.name }}</h3>
        </div>
        <div class="description text-body-1">
          <slot></slot>
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script setup lang="ts">
import type { CustomerDTO, StaffDTO } from '@stealzone/shared';

const props = defineProps({
  person: { type: Object as PropType<StaffDTO | CustomerDTO>, required: true },
  personInactive: Boolean,
  active: Boolean,
});
</script>

<style lang="scss" scoped>
.c-person-bar {
  width: 100%;
  cursor: pointer;
  overflow-x: auto;
  transition: border-left 0.2s ease-in-out;
  border-left: 0px solid $primary-color;
  .person-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-width: 360px;
    gap: 30px;
    padding: 20px 7px;
    border-bottom: 1px $grey-color solid;

    .c-prepend {
      .c-identify {
        display: flex;
        gap: 24px;
        align-items: center;
      }
    }
  }
}
.person-inactive {
  color: $grey-dark-color;
}
.active {
  border-left: 5px solid $primary-color;
}
</style>
