<template>
  <div class="body">
    <div
      v-for="(item, index) in processedService"
      class="item"
      v-ripple
      @click="
        upsert({
          item: { ...item, serviceCategory: { id: props.serviceCategory.id } },
        })
      "
    >
      <div class="text-body-2 font-weight-semibold">{{ index + 1 }}.</div>
      <div class="d-flex flex-column w-100 gap-5">
        <div class="item-header">
          <div class="text-body-2 font-weight-semibold">
            {{ item.name }}
          </div>
        </div>
        <div
          :class="['item-body', { 'item-bar': item.enableOption }]"
          v-for="option in _orderBy(item.serviceOption, x => x.name)"
        >
          <div
            class="prepend mt-1"
            v-if="item.serviceOption.length > 1 && item.enableOption"
          >
            <div class="text-body-2 font-weight-semibold text-truncate">
              {{ option.name }}
            </div>
          </div>

          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center gap-5">
              <div class="text-body-2 text-no-wrap">
                {{ option.duration }} min
              </div>
              <div class="icon" v-if="option?.expressible">
                <Icon
                  name="fluent:flash-32-filled"
                  size="14"
                  style="color: #fbc02d"
                />
              </div>
            </div>
            <div class="text-body-2 text-no-wrap">RM {{ option.price }}</div>
          </div>
        </div>
      </div>
    </div>

    <CHButton
      @click="
        upsert({ item: { serviceCategory: { id: props.serviceCategory.id } } })
      "
      class="mt-1"
    >
      <Icon name="material-symbols:add-2-rounded" size="20"></Icon>
    </CHButton>
  </div>
</template>
<style lang="scss" scoped>
.body {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  padding: 0 16px;
  width: 100%;
  gap: 6px;
  .item {
    background-color: white;
    border-radius: 16px;
    padding: 12px 16px;
    padding-left: 15px;
    padding-top: 16px;
    display: flex;
    cursor: pointer;
    gap: 5px;
    .item-header {
      display: flex;
      justify-content: space-between;
      .label {
      }
      .icon {
      }
    }

    .item-body {
      display: flex;
      font-weight: bold;
      flex-direction: column;
      gap: 2px;
      .prepend {
        display: flex;
        align-items: center;
        gap: 2px;
        .name {
          margin-right: 5px;
          width: 120px;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        .icon {
          display: flex;
          align-items: center;
        }
        .duration {
        }
      }
      .price {
      }
    }
    .item-bar {
      background-color: $grey-color;
      padding: 10px 16px;
      border-radius: 20px;
    }
  }
  .add-item {
    justify-content: center;
  }
}
</style>
<script setup>
const props = defineProps({ service: Array, serviceCategory: Object });

const { upsert } = useAction({ pKey: 'service' });

const processedService = computed(() =>
  _orderBy(props.service, x => x.priority, 'desc').map(x => ({
    ...x,
    serviceOption: x.serviceOption.filter(y => y.active),
  }))
);
</script>
