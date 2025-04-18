<template>
  <CHContainer class="py-0" width-free>
    <div class="c-header">
      <div class="c-identity">
        <div class="c-avatar">
          <div class="avatar">
            <v-img :src="data?.url" cover position="center" height="104" />
          </div>
        </div>
        <div class="d-flex flex-column justify-space-between mt-4 mb-5 w-100">
          <div class="d-flex justify-space-between w-100">
            <div class="title-1">{{ user?.name }}</div>

            <CHDialog>
              <template #activator="{ props: activator }">
                <v-btn
                  v-bind="activator"
                  icon="mdi-chevron-left"
                  size="32"
                  flat
                  color="primary"
                  @click="handleEdit"
                >
                  <v-icon size="24">mdi-pencil</v-icon>
                </v-btn>
              </template>
              <StaffPortalProfileForm />
            </CHDialog>
          </div>
          <div class="subtitle-1">{{ user?.role?.name }}</div>
        </div>
      </div>
      <div class="d-flex justify-space-between mx-6 mb-2">
        <div class="title-3 font-weight-semibold">Email</div>
        <div class="body-1">{{ user?.person?.email }}</div>
      </div>
      <div class="d-flex justify-space-between mx-6">
        <div class="title-3 font-weight-semibold">Phone</div>
        <div class="body-1">{{ user?.person?.phone }}</div>
      </div>
    </div>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-header {
  margin-top: 90px;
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
    gap: 20px;
    margin-bottom: 12px;
    margin-left: 25px;
    .c-avatar {
      display: flex;
      align-items: center;
      .avatar {
        min-width: 120px;
        min-height: 120px;
        border: 8px solid white;
        border-radius: 150%;
        background-color: $grey-dark-color;
        overflow: hidden;
      }
    }
    .title-1 {
      color: white;
    }
  }
}
</style>
<script setup lang="ts">
const handleEdit = () => {};
const user = useUser();
const { findOne } = useObjectInfra();
const { data } = findOne(user.value?.iconKey ?? '');
</script>
