<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12">
        <PromotionPointFormMilestone
          v-for="(_, i) in form.promotionPointList"
          :index="i + 1"
          :isLast="i == form.promotionPointList!.length - 1"
          v-model:minSpend="form.promotionPointList![i].minSpend"
          v-model:service="form.promotionPointList![i].service"
          @up="handleMoveUp(form.promotionPointList!, i)"
          @down="handleMoveDown(form.promotionPointList!, i)"
          @remove="handleRemove(form.promotionPointList!, i)"
        />
      </v-col>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButton
            @click="
              form.promotionPointList!.push({
                minSpend: 0,
                priority: 0,
                service: undefined,
              })
            "
          >
            Add Milestone
          </CHButton>
          <CHInputSwitch
            v-model="form.active"
            label="Active"
            hide-details
            density="compact"
          />
        </div>
      </template>
    </CHForm>
  </CHCard>
</template>

<script setup lang="ts">
import type {
  UpsertPromotionPointDTO,
  PromotionPointDTO,
} from '@stealzone/shared';

const pKey = 'promotion-point';
const { form } = useForm<UpsertPromotionPointDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { promotionPointList: [] },
  appearance: { header: { title: 'Promotion Point' } },
  afterSuccess: { reset: false },
});

const handleRemove = (arr: PromotionPointDTO[], targetIndex: number) => {
  const target = { ...arr[targetIndex] };
  arr.splice(targetIndex, 1);
  return target;
};

const handleMoveUp = (arr: PromotionPointDTO[], targetIndex: number) =>
  arr.splice(targetIndex - 1, 0, handleRemove(arr, targetIndex));

const handleMoveDown = (arr: PromotionPointDTO[], targetIndex: number) =>
  arr.splice(targetIndex + 1, 0, handleRemove(arr, targetIndex));
</script>

<style lang="scss" scoped>
.c-milestone-list {
  height: 420px;
  overflow-y: auto;
  .milestone-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
.toggle-button {
  transition: margin 0.3s;
}
.value-active {
  margin-top: 20px;
}
</style>
