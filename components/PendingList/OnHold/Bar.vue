<template>
  <CHDialog width="700" :disabled="props.readOnly">
    <template #activator="{ props: attr }">
      <div class="d-flex gap-15 align-center">
        <CHButtonConfirm
          @confirm="handleUpdateMarkAsOrder"
          :title="`${ordered ? 'Unmark as Ordered' : 'Mark as Ordered'}`"
        >
          <template #activator="{ props: activator }">
            <v-checkbox
              readonly
              :model-value="ordered != null"
              hide-details
              v-bind="activator"
            ></v-checkbox>
          </template>

          <div class="text-justify">
            Are you sure you want to
            {{ ordered ? 'unmark as ordered' : 'mark as ordered' }}?
            <b>This action cannot be undone</b>.
          </div>
        </CHButtonConfirm>
        <div
          :class="['c-on-hold-code-bar', { 'cursor-pointer': !props.readOnly }]"
          v-bind="attr"
          v-ripple="!props.readOnly"
        >
          <div class="c-identity">
            <div class="title-3">
              #{{ props.onHold?.orderItem?.order?.no }} -
              {{ props.onHold?.orderItem?.no }}
              {{ props.onHold?.orderItem?.itemCategory?.name }}
            </div>
            <CoreChip
              :type="props.onHold?.releasedAt ? 'success' : 'warning'"
              v-if="!mdAndDown"
            >
              {{ props.onHold?.releasedAt ? 'Released' : 'Pending' }}
            </CoreChip>
          </div>
          <div class="title-4 mt-2">
            {{ props.onHold?.serviceOption?.service?.name }}
            <span
              class="body-2"
              v-if="props.onHold?.serviceOption?.service.enableOption"
            >
              - {{ props.onHold?.serviceOption?.name }}
            </span>
          </div>

          <CoreChip
            :type="props.onHold?.releasedAt ? 'success' : 'warning'"
            v-if="mdAndDown"
            class="mt-3"
          >
            {{ props.onHold?.releasedAt ? 'Released' : 'Pending' }}
          </CoreChip>
        </div>
      </div>
    </template>
    <slot></slot>
  </CHDialog>
</template>
<style lang="scss" scoped>
.c-on-hold-code-bar {
  background-color: $grey-color;
  border-radius: $secondary-border-radius;
  padding: 18px 24px;
  width: 100%;
  min-height: 60px;
  .c-identity {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
  }
}
</style>
<script setup lang="ts">
import type { OnHoldDTO } from '@stealzone/shared';

const props = defineProps({
  onHold: Object as PropType<OnHoldDTO>,
  readOnly: Boolean,
});
const { mdAndDown } = useMediaQuery();
const snackbar = useSnackbar();

const stack = useStackState();

const ordered = computed(() => props.onHold?.orderedAt);

const handleUpdateMarkAsOrder = async () => {
  await usePatchFetch(
    `/on-hold/mark-as${ordered.value ? '-not' : ''}-ordered/${props.onHold?.id}`,
    {
      onSuccess: x => {
        snackbar.success(`${ordered.value ? 'Unm' : 'M'}arked as Ordered`);
        stack.pop();
      },
    }
  );
};
</script>
