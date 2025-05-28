<template>
  <CHPage :pKey hide-header>
    <div class="h-100 overflow-hidden d-flex flex-column">
      <PromotionSectionTab v-model="tabIndex" v-if="smAndDown" />
      <CHCard
        :class="[
          'h-100 d-flex flex-column overflow-hidden',
          { 'has-tab': smAndDown },
        ]"
      >
        <CHContainer width-free class="pb-0" v-if="!smAndDown">
          <h2 class="font-weight-semibold">Promotion</h2>
        </CHContainer>
        <div class="c-promotion">
          <CHContainer
            class="c-promotion-code"
            v-if="!smAndDown || tabIndex == 0"
          >
            <div class="c-section-title" v-if="!smAndDown">Promo Code</div>
            <PromotionCode />
          </CHContainer>
          <div class="c-loyalty-stamp" v-if="!smAndDown || tabIndex == 1">
            <CHContainer class="c-section-title pb-0" v-if="!smAndDown">
              Loyalty Stamp
            </CHContainer>
            <PromotionPoint />
          </div>
        </div>
      </CHCard>
    </div>
  </CHPage>
</template>
<style lang="scss" scoped>
.has-tab {
  border-top-left-radius: unset !important;
}
.c-promotion {
  display: flex;
  height: 100%;
  overflow: hidden;
  .c-section-title {
    @extend .title-3;
  }
  .c-promotion-code {
    flex: 5;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    border-right: 1px solid $grey-color;
    .c-list {
      height: 100%;
      .list {
        display: flex;
        flex: 1;
        flex-direction: column;
        overflow: auto;
        .c-bar {
          display: flex;
          flex-direction: column;
          width: 100%;
        }
      }
    }
  }
  .c-loyalty-stamp {
    flex: 3;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
}
</style>
<script lang="ts" setup>
useHead({ title: 'Promotion' });

const { smAndDown } = useMediaQuery();

const { pKey } = usePage({ key: 'promotion' });

const tabIndex = ref(0);
</script>
