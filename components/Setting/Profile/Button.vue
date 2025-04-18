<template>
  <div class="c-setting-button text-body-2" v-ripple>
    <div><slot></slot></div>
    <v-icon color="black"> mdi-chevron-right </v-icon>
  </div>
</template>
<style lang="scss" scoped>
.c-setting-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid $grey-color;
  cursor: pointer;
  padding: 20px 14px;
  @media screen and (min-width: $sm) {
    padding: 24px 18px;
  }
}
</style>
<script setup lang="ts"></script>
