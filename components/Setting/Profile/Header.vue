<template>
  <div>
    <div class="c-header">
      <div class="c-identity">
        <div class="c-avatar">
          <div class="avatar">
            <v-img :src="image?.url" cover position="center" height="104" />
          </div>
        </div>
        <div
          class="d-flex flex-column justify-space-between my-4 w-100 gap-10 overflow-hidden"
        >
          <div class="d-flex justify-space-between align-center w-100 gap-8">
            <h2 class="font-weight-semibold text-truncate text-white">
              {{ user?.name }}
            </h2>

            <CHDialog>
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  flat
                  variant="text"
                  color="white"
                  icon
                  size="36"
                  class="mr-2"
                >
                  <Icon
                    size="24"
                    name="material-symbols:person-edit-outline-rounded"
                  ></Icon>
                </v-btn>
              </template>
              <SettingProfileForm />
            </CHDialog>
          </div>
          <h4 class="font-weight-semibold mt-3 mt-lg-2">
            {{ user?.role?.name }}
          </h4>
        </div>
      </div>
      <div class="d-flex justify-space-between mx-6 mb-2 text-body-1">
        <div class="font-weight-semibold">Email</div>
        <div>{{ user?.person?.email }}</div>
      </div>
      <div class="d-flex justify-space-between mx-6 text-body-1">
        <div class="font-weight-semibold">Phone</div>
        <div>{{ user?.person?.phone }}</div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-header {
  position: relative;
  z-index: 0;
  width: 100%;
  padding-bottom: 20px;
  &:after {
    content: '';
    position: absolute;
    z-index: -1;
    background-color: white;
    top: 60px;
    width: 100%;
    height: calc(100% - 60px);
    border-radius: $primary-border-radius;
  }
  .c-identity {
    display: flex;
    gap: 15px;
    margin-bottom: 12px;
    margin-left: 20px;
    .c-avatar {
      display: flex;
      align-items: center;
      .avatar {
        min-width: 100px;
        min-height: 100px;
        max-width: 100px;
        max-height: 100px;
        border: 6px solid white;
        border-radius: 150%;
        background-color: $grey-dark-color;
        overflow: hidden;
      }
    }
    .title-1 {
      color: white;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
  }
}
</style>
<script setup lang="ts">
const user = useUser();

const { findOne } = useObjectInfra();

const { data: image } = findOne(() => user.value?.iconKey ?? '', {
  watch: [() => user.value?.iconKey],
});
</script>
