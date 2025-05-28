<template>
  <div class="c-promotion-point">
    <CHContainer class="pb-0">
      <div
        class="d-flex align-center justify-space-between gap-10 promotion-point-header"
      >
        <div class="d-flex align-center gap-10">
          <div class="title-3">Status:</div>
          <CoreChip :type="active ? 'success' : 'error'">
            {{ active ? 'Active' : 'Inactive' }}
          </CoreChip>
        </div>
        <CHDialog button="Edit" width="1200">
          <PromotionPointForm />
        </CHDialog>
      </div>
    </CHContainer>

    <CHContainer class="c-milestone">
      <PromotionPointBar
        v-for="(item, i) in data"
        :index="i + 1"
        :minSpend="item?.minSpend"
        :service="item?.service?.name"
      />
    </CHContainer>
  </div>
</template>

<script setup lang="ts">
import type {
  PromotionPointDTO,
  UpsertPromotionPointDTO,
} from '@stealzone/shared';
const key = 'promotion-point';
const reg = useRefreshState(key);
const { data, refresh } = useCachedGetFetch<PromotionPointDTO[]>(key, {
  query: { limit: -1 },
  watch: [reg.state],
});

const active = await useConfigFetch('loyalty-stamp-active', true);

const { setForm } = useForm<UpsertPromotionPointDTO>({
  key: 'promotion-point',
});

watch(
  data,
  x => {
    if (data.value)
      setForm({ id: 1, promotionPointList: x, active: active.value });
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.c-promotion-point {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;

  .promotion-point-header {
    padding-bottom: 15px;
    border-bottom: 1px solid $grey-color;
  }
  .c-milestone {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
    overflow-y: auto;
    padding-top: 15px;
    padding-bottom: 15px;
  }
}
</style>
