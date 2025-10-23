<template>
  <v-layout
    :class="['c-layout rounded rounded-md', { 'c-layout-dense': smAndDown }]"
  >
    <ClientOnly>
      <v-app-bar
        :elevation="0"
        class="c-appbar"
        :height="smAndDown ? 80 : 100"
        scroll-behavior="hide"
        scroll-threshold="40"
      >
        <div class="c-header">
          <div class="header">
            <v-img
              src="/logo.png"
              :width="smAndDown ? '60px' : '80px'"
              :height="smAndDown ? '60px' : '80px'"
            ></v-img>
            <div class="c-title">
              <div class="branch-select">
                <CHInputSelect
                  v-model="branch"
                  :useOptions="useBranchOptions"
                  hide-details
                  menu-icon="mdi-chevron-down"
                  bgColor="transparent"
                />
              </div>
            </div>
          </div>
          <div class="d-flex align-center">
            <v-btn icon flat @click="navigateTo('/staff-portal')" color="white">
              <Icon
                name="tabler:device-mobile-share"
                size="24"
              ></Icon>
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
            <div class="d-flex gap-10" v-if="!smAndDown">
              <CHDialog width="800">
                <template #activator="{ props }">
                  <v-btn icon flat v-bind="props" color="white">
                    <Icon
                      name="material-symbols:qr-code-scanner-rounded"
                      size="24"
                    ></Icon>
                  </v-btn>
                </template>
                <OrderPickupCard />
              </CHDialog>
              <v-btn icon flat @click="handleLogout" color="white">
                <Icon name="material-symbols:logout-rounded" size="24" />
              </v-btn>
            </div>
          </div>
        </div>
      </v-app-bar>
    </ClientOnly>
    <ClientOnly>
      <v-navigation-drawer
        mobile-breakpoint="md"
        :expand-on-hover="!mdAndDown"
        v-model:rail="isRail"
        disable-route-watcher
        class="c-drawer d-flex flex-column h-100 justify-space-between overflow-hidden"
        permanent
        v-if="!smAndDown"
        :style="[`z-index: ${isEmpty ? 1000 : 0} !important`]"
      >
        <v-list nav class="c-nav-drawer" density="compact">
          <CHNavigationDrawerItem
            :navigation="filteredNavigations"
            :tooltip="mdAndDown"
            :isRail
          />
        </v-list>
        <v-list nav class="c-nav-drawer" density="compact">
          <v-list-item rounded="xl" @click="handleLogout">
            <template #prepend>
              <Icon name="ph:sign-out-bold" :class="`ml-${isRail ? 1 : 3}`" />
            </template>
            <template #title>
              <div class="ml-5">Logout</div>
            </template>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>
    </ClientOnly>
    <ClientOnly>
      <v-bottom-navigation
        bg-color="primary"
        mandatory
        class="bottom-bar"
        height="72"
        v-if="smAndDown"
      >
        <CHDialog width="800">
          <template #activator="{ props: activator }">
            <v-btn v-bind="activator" icon flat color="primary">
              <v-icon color="white">mdi-qrcode-scan</v-icon>
            </v-btn>
          </template>
          <OrderPickupCard />
        </CHDialog>
        <v-divider vertical></v-divider>

        <div class="w-100 d-flex align-center">
          <v-btn @click="drawerBottom = !drawerBottom" class="w-100 mr-4">
            <div class="d-flex gap-10">
              {{ currentNav?.name }}
            </div>
          </v-btn>
        </div>
      </v-bottom-navigation>
    </ClientOnly>
    <div class="c-main">
      <v-main
        :class="['main', { 'mx-auto': smAndDown }]"
        :max-height="smAndDown ? 'calc(100svh - 24px)' : undefined"
        :max-width="smAndDown ? 'calc(100svw - 20px)' : undefined"
        :width="smAndDown ? '100%' : undefined"
        height="100vh"
      >
        <slot></slot>
      </v-main>
    </div>

    <div id="reserved-sub-page-drawer"></div>
    <ClientOnly>
      <CHDialog v-model="dialogReSignIn" persistent width="fit-content">
        <SignInForm no-redirect></SignInForm>
      </CHDialog>
    </ClientOnly>
    <ClientOnly>
      <v-navigation-drawer
        location="bottom"
        class="rounded-lg c-bottom-drawer"
        v-model="drawerBottom"
        temporary
        touchless
        :style="{ bottom: drawerBottom ? '0px' : '-200px' }"
      >
        <v-list density="compact" nav>
          <CHNavigationDrawerItem :navigation="filteredNavigations" :isRail />
          <v-list-item>
            <CHButton class="mt-2 w-100" @click="handleLogout" color="error">
              Logout
            </CHButton>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>
    </ClientOnly>
  </v-layout>
</template>

<script lang="ts" setup>
definePageMeta({ layout: 'empty' });

const { filteredNavigations } = useNavigation();

const route = useRoute();

const currentNav = computed(() => {
  const _currentNav = _flatten(filteredNavigations.value).find(
    x => x.path == route.path
  );
  if (_currentNav) return _currentNav;
  if (route.path.startsWith('/order/'))
    return { icon: 'material-symbols:order-approve-rounded', name: 'ORDER' };
});

const isRail = ref(true);
const drawerBottom = ref(false);

useSharedState(true);

const { isEmpty } = useStackState();

const { data: branchOptions } = await useBranchOptions();
const branch = useBranchConfig();

watch(branchOptions, x => {
  if (_isEmpty(branch.value) && !_isEmpty(x)) branch.value = x[0];
});

const { logout, dialogReSignIn } = useAuth();
const { smAndDown, mdAndDown } = useMediaQuery();

const handleLogout = () => {
  logout();
  navigateTo('/sign-in');
};
</script>

<style lang="scss">
.c-nav-drawer {
  * {
    transition: all 0.15s ease-in-out;
  }
}

.c-bottom-drawer {
  border-bottom: unset !important;
  border-top-left-radius: $primary-border-radius !important;
  border-top-right-radius: $primary-border-radius !important;
  padding: 4px 8px;
  padding-bottom: 80px !important;
  height: 420px !important;
  .v-navigation-drawer__content {
    overflow: scroll;
  }
}

.with-footer {
  .page-main {
    padding-bottom: 60px;
  }
}

.bottom-bar {
  margin: 10px;
  width: calc(100% - 20px) !important;
}

body {
  background-color: $grey-color;
}
.c-layout {
  position: relative;
  &::after {
    content: '';
    width: 100%;
    height: 180px;
    position: absolute;
    background-color: $primary-color;
    z-index: -1;
  }
  .v-application {
    background-color: unset !important;
    .v-application__wrap {
      min-height: unset;
      max-height: calc(100dvh - var(--v-layout-top));
      @media screen and (min-width: $sm) {
        min-height: calc(100dvh - var(--v-layout-top));
      }
    }
  }
  &::before {
  }
  .c-appbar {
    z-index: 0 !important;
    background-color: unset !important;
    .c-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding-right: 8px;
      @media screen and (min-width: $xs) {
        padding-right: 12px;
      }
      @media screen and (min-width: $sm) {
        padding-right: 24px;
      }
      @media screen and (min-width: $lg) {
        padding-right: 30px;
      }
      .header {
        display: flex;
        align-items: center;
        height: 100%;
        gap: 12px;
        @media screen and (min-width: $sm) {
          padding-left: 12px;
          gap: 12px;
        }
        @media screen and (min-width: $md) {
          padding-left: 16px;
          gap: 18px;
        }
        @media screen and (min-width: $lg) {
          padding-left: 20px;
          gap: 24px;
        }
        @media screen and (min-width: $xl) {
          padding-left: 24px;
          gap: 30px;
        }
        .c-logo {
          width: 80px;
          height: 80px;
        }
        .c-title {
          display: flex;
          flex-direction: column;
          .breadcrumbs {
            @extend .body-2;
            color: white;
          }
          .branch-select {
            * {
              @extend .title-2;
              color: white;
              opacity: 1 !important;
              text-transform: uppercase;
            }
            input {
              opacity: 0 !important;
            }
            .v-field__input {
              padding: 0;
              padding-left: 5px;
            }
          }
        }
      }
    }
  }

  .bottom-bar {
    border-radius: $primary-border-radius !important;
    .v-btn__overlay {
      background: unset !important;
    }
  }
  .c-drawer {
    border-radius: $primary-border-radius;
    height: calc(100% - var(--v-layout-top)) !important;
    border: none;
    margin-bottom: 18px;
    @media screen and (min-width: $sm) {
      margin-bottom: 22px;
    }
    @media screen and (min-width: $md) {
      margin-bottom: 24px;
    }
    @media screen and (min-width: $lg) {
      margin-bottom: 28px;
    }
    @media screen and (min-width: $xl) {
      margin-bottom: 30px;
    }
    .v-list-item__prepend {
      max-width: 48px;
    }
  }

  .c-main {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    height: calc(100% - var(--v-layout-top)) !important;

    .main {
      .v-application__wrap {
        @media screen and (min-width: $sm) {
          padding-bottom: 22px;
        }
        @media screen and (min-width: $md) {
          padding-bottom: 24px;
        }
        @media screen and (min-width: $lg) {
          padding-bottom: 28px;
        }
        @media screen and (min-width: $xl) {
          padding-bottom: 30px;
        }
      }
    }
  }
}
.c-layout-dense {
  .c-appbar {
    .c-header {
      gap: 20px;
      padding-left: 22px;
      @media screen and (min-width: $xs) {
        padding-left: 24px;
      }
      @media screen and (min-width: $md) {
        padding-left: 28px;
      }
      @media screen and (min-width: $lg) {
        padding-left: 32px;
      }
      @media screen and (min-width: $xl) {
        padding-left: 36px;
      }
    }
  }
}
</style>
