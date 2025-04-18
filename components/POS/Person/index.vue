<template>
  <CHCard class="h-100 d-flex flex-column">
    <CHContainer class="pb-0 pl-3">
      <v-btn
        flat
        @click="handleBack"
        variant="text"
        rounded="lg"
        class="text-black px-2"
      >
        <Icon size="24" name="material-symbols:chevron-left-rounded"></Icon>
        <div class="font-weight-semibold text-capitalize">
          Back To Service Page
        </div>
      </v-btn>
    </CHContainer>
    <div class="c-person">
      <div
        class="prepend"
        v-if="loyaltyStampActive && !props.isMobile && !hideLoyaltyStamp"
      >
        <CHContainer class="title-3 pb-0">Loyalty Stamp</CHContainer>
        <div class="c-milestone">
          <CHContainer v-for="(item, i) in data" class="py-0">
            <PromotionPointBar
              :index="i + 1"
              :minSpend="item?.minSpend"
              :service="
                item?.service?.name
                  ? `${item?.service?.serviceCategory?.itemCategory?.name} - ${item?.service?.name}`
                  : undefined
              "
              direction="vertical"
              :status="getPointStatus(i)"
            />
          </CHContainer>
        </div>
        <v-divider />
        <div class="my-5">
          <CHContainer class="title-3 py-0">
            <div class="d-flex justify-space-between align-center">
              <div>Redeemable Service</div>
            </div>
          </CHContainer>
          <CHContainer class="d-flex flex-column mt-1 py-0">
            <div
              v-if="!_isEmpty(redeemableService)"
              v-for="[name, quantity] in redeemableService"
              class="d-flex justify-space-between text-body-2"
            >
              <div>{{ name }}</div>
              <div style="white-space: nowrap">x {{ quantity }}</div>
            </div>
            <div v-else class="text-body-2 text-disabled">Empty</div>
          </CHContainer>
        </div>
      </div>
      <div class="append">
        <div class="person">
          <CHContainer class="c-person-section customer-section pb-0">
            <div class="title-3">Customer Info</div>
            <div class="section-body">
              <div class="section-action-bar">
                <CHInputAutocomplete
                  v-model="order.customer"
                  :useOptions="useCustomerOptions"
                  prepend-inner-icon="mdi-magnify"
                  placeholder="Search"
                  hide-details
                  clearable
                  itemTitle="optionName"
                  density="comfortable"
                  :addon-items="order?.customer ? [order?.customer] : []"
                />
                <CHButton @click="emits('customer')">
                  {{ order.customer ? 'Edit' : 'Create' }}
                </CHButton>
                <!-- <CHButtonDialog
                  :text="order.customer ? 'Edit' : 'Create'"
                  width="900"
                  :opacity="0.9"
                  persistent
                >
                  <CustomerForm
                    :handleSubmit="handleSubmit"
                    :item="useCustomerModel(order.customer ?? {})"
                  />
                </CHButtonDialog> -->
              </div>
              <CustomerCard :customer="order.customer" readonly />
            </div>
          </CHContainer>
          <CHContainer class="c-person-section py-0">
            <div class="title-3">Promo Code</div>
            <div class="section-body">
              <div class="section-action-bar">
                <CHInputAutocomplete
                  v-model="order.promotionCode"
                  placeholder="Select a promotion"
                  :useOptions="
                    () =>
                      usePromotionCodeOptions({
                        transform: promotionCodeTransform,
                      })
                  "
                  hide-details
                  clearable
                  density="comfortable"
                />
              </div>
              <PromotionCodeBar
                :promotion="order.promotionCode"
                read-only
                hide-status
                hide-service
                hide-name
              />
            </div>
          </CHContainer>
          <CHContainer class="c-person-section staff-section py-0">
            <div class="title-3">Sold By</div>
            <div class="section-body">
              <div
                :class="[
                  'c-staff',
                  { 'c-staff-selected': order.staff?.id == s.id },
                ]"
                v-for="s in staff"
                @click="order.staff = s"
              >
                <div class="staff-name">{{ s.name }}</div>
              </div>
            </div>
          </CHContainer>
        </div>
      </div>
    </div>
  </CHCard>
</template>

<script setup lang="ts">
import type {
  OrderItemDTO,
  PointTrackingDTO,
  PromotionCodeDTO,
  PromotionPointDTO,
} from '@stealzone/shared';

const props = defineProps({
  isMobile: Boolean,
  hideLoyaltyStamp: Boolean,
  customTitle: String,
});
const emits = defineEmits(['back', 'customer']);
const branch = useCookieState('branch');
const { data: staff } = await useStaffSoldByOptions({
  filter: () => ({ branch: { id: branch.value?.id } }),
});

const loyaltyStampActive = await useConfigFetch('loyalty-stamp-active');

// Promotion Point (Loyalty Stamp) =================================================================

const key = 'promotion-point';
const reg = useRefreshState(key);
const { data } = useCachedGetFetch<PromotionPointDTO[]>(key, {
  query: { limit: -1 },
  watch: [reg.state],
});

const { order } = usePOS();
const {
  currentCollectService,
  isUnlockedLoyaltystamp,
  orderItemFormWithoutCurrentCollectProcessed,
  redeemableService: _redeemableService,
} = usePOSCart(order);

// redeemable service
const redeemableService = computed(() => {
  return Object.entries(
    _groupBy(
      _redeemableService.value,
      x =>
        `${x.service?.serviceCategory?.itemCategory?.name} - ${x.service?.name}`
    )
  ).map(x => [x[0], x[1].length]);
});

// Point Tracking =================================================================
const _pointBalance = computed(
  () => order.value?.customer?.promotionPointBalance ?? 0
);

const pointCollect = computed(() => {
  let itemsPrice = _orderBy(
    orderItemFormWithoutCurrentCollectProcessed.value?.map(x =>
      _sumBy(x.serviceOption, y => y.price ?? 0)
    ),
    x => x,
    'asc'
  );

  const futureMilestone =
    data.value?.slice(_pointBalance.value, (data.value ?? [])?.length) ?? [];
  let point = 0;
  while (!_isEmpty(itemsPrice)) {
    const index = itemsPrice.findIndex(
      x => x >= futureMilestone[point]?.minSpend
    );
    if (index < 0) break;
    itemsPrice.splice(index, 1);
    point++;
  }

  currentCollectService.value = (data.value ?? [])
    ?.slice(_pointBalance.value, point + _pointBalance.value)
    .filter(x => x?.service) as unknown as PointTrackingDTO[];

  return point;
});

const pointBalance = computed(() => pointCollect.value + _pointBalance.value);

const getPointStatus = (index: number) => {
  if (!isUnlockedLoyaltystamp.value) return 'disabled';
  if (index < +_pointBalance.value) return 'past';
  if (index < pointBalance.value) return 'current';
  return 'future';
};

// Promotion Code =================================================================
const promotionCodeTransform = (x: PromotionCodeDTO[]) =>
  (x ?? [])?.filter(x =>
    (order.value?.orderItem as OrderItemDTO[])?.some(y =>
      y.serviceOption?.some(z => x?.service?.some(t => t.id == z.service.id))
    )
  );

const handleBack = () => {
  emits('back');
};

// const handleSubmit = (model, func) => {
//   const form = _cloneDeep(model.value.form);
//   order.customer = { ..._cloneDeep(form), optionName: form?.name };
//   popActiveQueue('dialog');
// };
</script>

<style lang="scss" scoped>
.c-person {
  display: flex;
  height: 100%;
  overflow: hidden;
  .prepend {
    border-right: 1px solid $grey-color;
    display: flex;
    flex-direction: column;
    min-width: 200px;
    @media screen and (min-width: $xs) {
      min-width: 230px;
    }
    @media screen and (min-width: $md) {
      min-width: 240px;
    }
    @media screen and (min-width: $lg) {
      min-width: 270px;
    }
    @media screen and (min-width: $xl) {
      min-width: 340px;
    }
    .c-milestone {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow-y: auto;
      padding-top: 15px;
      padding-bottom: 15px;
      gap: 4px;
    }
  }
  .append {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    gap: 15px;
    .person {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: auto;
      .c-person-section {
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-bottom: 20px;
        .section-body {
          .section-action-bar {
            display: flex;
            gap: 10px;
            align-items: center;
            margin-bottom: 10px;
          }
          .c-staff {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background-color: $grey-color;
            cursor: pointer;
            border-radius: $xsallest-border-radius;
            min-height: 60px;
            flex: 1;
            @media screen and (min-width: $xs) {
              border-radius: $secondary-border-radius;
              min-height: 65px;
            }
            @media screen and (min-width: $md) {
              border-radius: $secondary-border-radius;
              min-height: 70px;
            }
            @media screen and (min-width: $lg) {
              border-radius: $primary-border-radius;
              min-height: 75px;
            }
            @media screen and (min-width: $xl) {
              border-radius: $primary-border-radius;
              min-height: 80px;
            }
            .staff-position {
              @extend .title-3;
            }
            .staff-name {
              @extend .body-1;
            }
          }
          .c-staff-selected {
            background-color: $primary-color;
            * {
              color: white;
            }
          }
        }
      }
      .customer-section {
      }
      .staff-section {
        .section-body {
          display: flex;
          flex-wrap: wrap;
          gap: 16px 20px;
          .c-staff {
            min-width: 100px;
            @media screen and (min-width: $xs) {
              min-width: 120px;
            }
            @media screen and (min-width: $md) {
              min-width: 140px;
            }
            @media screen and (min-width: $lg) {
              min-width: 160px;
            }
            @media screen and (min-width: $xl) {
              min-width: 180px;
            }
          }
        }
      }
    }
  }
}
</style>
