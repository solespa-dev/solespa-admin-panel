<template>
  <div class="c-side-bar h-100">
    <SettingProfileHeader />

    <v-fade-transition hide-on-leave>
      <CHCard
        class="d-flex flex-column overflow-hidden h-100"
        v-if="!_isEmpty(selectedSection)"
      >
        <SettingSectionBranch
          v-if="selectedSection == 'Branch'"
          :handleBack="handleBack"
        />
        <SettingSectionItemCategory
          v-if="selectedSection == 'ItemCategory'"
          :handleBack="handleBack"
        />
        <SettingSectionWorkingHour
          v-if="selectedSection == 'WorkingHour'"
          :handleBack="handleBack"
        />
        <SettingSectionRole
          v-if="selectedSection == 'Role'"
          :handleBack="handleBack"
        />
        <SettingSectionPaymentMethod
          v-if="selectedSection == 'PaymentMethod'"
          :handleBack="handleBack"
        />
      </CHCard>
      <CHCard class="c-preference" v-else>
        <CHContainer v-if="smAndDown">
          <h3 class="font-weight-semibold">Settings</h3>
        </CHContainer>
        <div class="preference" v-if="smAndDown">
          <SettingProfileButton @click="selectedSection = 'Branch'">
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-4">mdi-store-marker-outline</v-icon>
              <div>Branch</div>
            </div>
          </SettingProfileButton>
          <SettingProfileButton @click="selectedSection = 'ItemCategory'">
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-4">mdi-shape-plus-outline</v-icon>
              <div>Item Category</div>
            </div>
          </SettingProfileButton>
          <SettingProfileButton @click="selectedSection = 'WorkingHour'">
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-4">mdi-timetable</v-icon>
              <div>Working Hour</div>
            </div>
          </SettingProfileButton>
          <SettingProfileButton @click="selectedSection = 'Role'">
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-4">
                mdi-shield-account-variant-outline
              </v-icon>
              <div>Role & Permission</div>
            </div>
          </SettingProfileButton>
          <SettingProfileButton @click="selectedSection = 'PaymentMethod'">
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-4">
                mdi-credit-card-settings-outline
              </v-icon>
              <div>Payment Method</div>
            </div>
          </SettingProfileButton>
        </div>
        <CHContainer class="pb-0">
          <h3 class="font-weight-semibold">Preference</h3>
        </CHContainer>
        <div class="preference">
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Change Password
              </SettingProfileButton>
            </template>
            <SettingProfileChangePasswordForm />
          </CHDialog>
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Manage Membership Fee
              </SettingProfileButton>
            </template>
            <SettingManageMembershipPriceForm />
          </CHDialog>
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Manage Express Fee
              </SettingProfileButton>
            </template>
            <SettingManageExpressPriceForm />
          </CHDialog>
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Manage QC Interval
              </SettingProfileButton>
            </template>
            <SettingManageQCIntervalForm />
          </CHDialog>
          <CHDialog h>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Change Weekly Calendar Interval
              </SettingProfileButton>
            </template>
            <SettingWeeklyCalendarIntervalForm />
          </CHDialog>
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Change Terminal Setting
              </SettingProfileButton>
            </template>
            <SettingTerminalSettingForm />
          </CHDialog>
          <CHDialog>
            <template #activator="{ props }">
              <SettingProfileButton v-bind="props">
                Manual Reschedule
              </SettingProfileButton>
            </template>
            <CHCardConfirmation
              title="Confirm Reschedule "
              @confirm="handleReschedule"
            >
              <div class="text-justify">
                Are you sure you want to reschedule staff task? ({{
                  branch?.name
                }}) <b>This action cannot be undone</b>.
              </div>
            </CHCardConfirmation>
          </CHDialog>
          <SettingProfileButton @click="$router.push('/staff-portal')">
            To Staff Portal
          </SettingProfileButton>
          <!-- <SettingProfileButton @click="handleReset">Reset</SettingProfileButton> -->
          <div class="d-flex justify-center w-100 caption my-1">V 1.1.4</div>
        </div>
      </CHCard>
    </v-fade-transition>
  </div>
</template>

<script setup lang="ts">
const { smAndDown } = useMediaQuery();
const accessToken = useCookie('access-token');
const branch = useCookieState('branch');

const stack = useStackState();

const handleReschedule = async () => {
  await usePatchFetch(`/staff-task/reschedule/${branch.value?.id}/thoroughly`);
  stack.pop();
};

const selectedSection = ref<
  'Branch' | 'ItemCategory' | 'WorkingHour' | 'Role' | 'PaymentMethod' | null
>();

const handleBack = () => {
  selectedSection.value = null;
};
</script>

<style lang="scss" scoped>
.c-side-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  // flex: 1;
  overflow: hidden;
  @media screen and (min-width: $sm) {
    gap: 15px;
    overflow-y: unset;
    width: 320px;
  }
}
.c-preference {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: auto !important;
  @media screen and (min-width: $sm) {
    overflow: hidden;
  }
  .preference {
    @media screen and (min-width: $sm) {
      overflow: auto;
    }
  }
}
.c-logout-btn {
  height: 48px;
  border-radius: 150px;
  @media screen and (min-width: $sm) {
    height: 60px;
  }
}
</style>
