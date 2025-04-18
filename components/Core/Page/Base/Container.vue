<template>
  <div class="c-container"><slot></slot></div>
</template>
<style lang="scss" scoped>
.c-container {
  padding: 0 16px 0px;
  @media screen and (min-width: $sm) {
    padding: 0 16px 0px;
  }
  @media screen and (min-width: $md) {
    padding: 0 18px 0px;
  }
  @media screen and (min-width: $lg) {
    padding: 0 22px 0px;
  }
  @media screen and (min-width: $xl) {
    padding: 0 24px 0px;
  }
}
</style>
