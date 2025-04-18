<template>
  <div
    :class="[
      'service-item',
      {
        'service-item-selected': isServiceSelected,
        'service-multiple-option': enableOption,
      },
    ]"
    @click="enableOption ? undefined : $emit('toggleItem', getValue())"
    v-ripple="!enableOption"
  >
    <!-- service header =============================================================================================== -->
    <div class="c-header">
      <div class="prepend">
        <div class="c-icon" v-if="serviceAttribute?.expressible">
          <Icon
            name="fluent:flash-32-filled"
            size="16"
            style="color: #fbc02d"
          />
        </div>
        <div class="text-body-2">{{ props.service?.name }}</div>
      </div>
      <Icon
        v-if="!enableOption"
        size="16"
        :name="
          isServiceSelected
            ? 'material-symbols:check-rounded'
            : 'material-symbols:add-rounded'
        "
      />

      <v-fab-transition duration="150">
        <div
          class="pos-service-btn-remove"
          v-if="isServiceSelected && !enableOption"
        >
          <Icon size="14" name="material-symbols:remove-rounded"></Icon>
        </div>
      </v-fab-transition>
    </div>
    <!-- options =============================================================================================== -->
    <div class="c-option" v-if="enableOption">
      <div
        class="option"
        v-for="(option, i) in props.service?.serviceOption"
        v-show="option.active"
        @click="$emit('toggleItem', getValue(i))"
        v-ripple
      >
        <div class="prepend">
          <div class="c-icon" v-if="option?.expressible">
            <Icon
              name="fluent:flash-32-filled"
              size="16"
              style="color: #fbc02d"
            />
          </div>
          <div class="text-body-2">{{ option.name }}</div>
        </div>

        <Icon
          size="16"
          :name="
            selectedOptionId == option.id
              ? 'material-symbols:check-rounded'
              : 'material-symbols:add-rounded'
          "
        />
        <v-fab-transition duration="150">
          <div
            class="pos-service-btn-remove"
            v-if="selectedOptionId == option.id"
          >
            <Icon size="14" name="material-symbols:remove-rounded"></Icon>
          </div>
        </v-fab-transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ServiceDTO, ServiceOptionDTO } from '@stealzone/shared';

const props = defineProps({ service: Object as PropType<ServiceDTO> });

const { currentOrderItem } = usePOS();

const isServiceSelected = computed(() => {
  for (const serviceOption of props.service?.serviceOption ?? [])
    if (currentOrderItem.value.serviceOptionIds.includes(serviceOption.id))
      return true;
  return false;
});
const enableOption = computed(() => props.service?.enableOption);
const serviceAttribute = computed(() =>
  enableOption.value
    ? ({} as ServiceOptionDTO)
    : props.service?.serviceOption[0]
);
const selectedOptionId = computed(() => {
  if (!isServiceSelected.value || !enableOption.value) return null;
  const _serviceMatched = currentOrderItem.value.serviceOption.find(
    x => x.service.id == props.service?.id
  );
  return _serviceMatched?.id;
});

const getValue = (index?: number) => ({
  ..._pick(toRaw(props.service?.serviceOption[index ?? 0]), [
    'id',
    'price',
    'expressible',
    'expressType',
    'serviceOptionBundlePrice',
    ...(enableOption.value ? ['name'] : []),
  ]),
  service: _pick(props.service, ['id', 'name', 'enableOption']),
});
</script>

<style lang="scss" scoped>
.service-item {
  @extend .body-1;
  display: flex;
  flex-direction: column;
  position: relative;

  border-radius: 150px;
  padding-left: 14px;
  background-color: $grey-color;
  cursor: pointer;
  gap: 8px;
  transition: background-color 0.15s;
  width: 280px;
  padding: 4px 10px;
  @media screen and (min-width: $xs) {
    width: 240px;
    padding: 6px 12px;
  }
  @media screen and (min-width: $md) {
    width: 260px;
    padding: 8px 14px;
  }
  @media screen and (min-width: $lg) {
    width: 280px;
    padding: 10px 16px;
  }
  @media screen and (min-width: $xl) {
    width: 320px;
    padding: 12px 20px;
  }
  * {
    user-select: none;
  }
  .pos-service-btn-remove {
    right: -8px;
    @media screen and (min-width: $xs) {
      right: -10px;
    }
    @media screen and (min-width: $md) {
      right: -12px;
    }
    @media screen and (min-width: $lg) {
      right: -16px;
    }
    @media screen and (min-width: $xl) {
      right: -20px;
    }
  }
  .c-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
  .c-option {
    display: flex;
    flex-direction: column;
    gap: 5px;
    .option {
      @extend .body-1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      position: relative;
      border-radius: 150px;
      background-color: white;
      padding: 2px 8px;
      padding-right: 12px;
      cursor: pointer;
      @media screen and (min-width: $xs) {
        padding: 2px 8px;
        padding-right: 14px;
      }
      @media screen and (min-width: $md) {
        padding: 3px 10px;
        padding-right: 16px;
      }
      @media screen and (min-width: $lg) {
        padding: 3px 10px;
        padding-right: 18px;
      }
      @media screen and (min-width: $xl) {
        padding: 4px 12px;
        padding-right: 20px;
      }
      .prepend {
        gap: 5px;
      }
    }
  }
}
.prepend {
  display: flex;
  gap: 10px;
  align-items: center;
  .c-icon {
    background-color: white;
    border-radius: 150px;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 1px;
  }
}
.service-item-selected {
  background-color: $grey-dark-color;
}
.service-multiple-option {
  cursor: unset;
  border-radius: 18px;
  padding: 12px 14px;
  @media screen and (min-width: $xs) {
    padding: 13px 15px;
  }
  @media screen and (min-width: $md) {
    padding: 14px 16px;
  }
  @media screen and (min-width: $lg) {
    padding: 15px 17px;
  }
  @media screen and (min-width: $xl) {
    padding: 16px 18px;
  }
}
</style>
