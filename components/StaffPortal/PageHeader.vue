<template>
  <CHContainer class="c-header">
    <div class="d-flex align-center h-100 w-100" style="color: white">
      <div class="d-flex justify-space-between w-100 align-center">
        <!-- <div style="width: 60px"></div> -->
        <h3 class="font-weight-semibold pl-2"><slot></slot></h3>

        <div class="d-flex justify-end" style="width: 60px">
          <!-- <v-btn
          icon
          flat
          color="primary"
          @click="$emit('refresh')"
          v-if="!props.hideRefresh"
          variant="text"
        >
          <v-icon color="white">mdi-refresh</v-icon>
        </v-btn> -->

          <v-btn
            icon
            flat
            variant="text"
            @click="navigateTo('/')"
            color="white"
          >
            <Icon name="tabler:device-mobile-share" size="24"></Icon>
          </v-btn>
          <CHDialog>
            <template #activator="{ props: activator }">
              <v-btn
                v-bind="activator"
                icon
                flat
                color="primary"
                variant="text"
              >
                <Icon
                  name="material-symbols:shelves-outline-rounded"
                  class="text-white"
                  size="24"
                ></Icon>
              </v-btn>
            </template>
            <StaffPortalRackManager></StaffPortalRackManager>
          </CHDialog>
          <CHDialog>
            <template #activator="{ props: activator }">
              <v-btn
                v-bind="activator"
                icon
                flat
                color="primary"
                variant="text"
              >
                <Icon
                  name="material-symbols:qr-code-scanner-rounded"
                  class="text-white"
                  size="24"
                ></Icon>
              </v-btn>
            </template>
            <OrderPickupCard />
          </CHDialog>
        </div>
      </div>
    </div>

    <div class="d-flex justify-center w-100 align-end">
      <slot name="subheader"></slot>
    </div>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-header {
  // min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 10px;
}
</style>
<script lang="ts" setup>
const props = defineProps({ hideRefresh: Boolean });
const router = useRouter();
</script>
