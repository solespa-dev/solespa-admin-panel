<template>
  <div class="c-side-attendance">
    <CHContainer>
      <h3 class="font-weight-semibold">Pending Application</h3>
    </CHContainer>
    <div class="c-section">
      <CHContainer class="section py-0">
        <AttendanceSideLeaveBar :applications="pendingApplication" />
      </CHContainer>
    </div>
    <CHContainer
      class="d-flex justify-end gap-10"
      v-if="adminAccessPermissionValue?.some(x => x.id == 55)"
    >
      <CHDialog
        width="800"
        :disabled="_isEmpty(historyApplication)"
        button="History"
        button-variant="outlined"
        button-color="info"
      >
        <CHCard>
          <CHForm :ch-key="pKey">
            <v-col cols="12" class="py-0">
              <AttendanceSideLeaveBar :applications="historyApplication" />
            </v-col>
          </CHForm>
        </CHCard>
      </CHDialog>
      <CHDialog
        button="Manage"
        width="800"
        :disabled="_isEmpty(pendingApplication)"
        variant="right-drawer"
      >
        <AttendanceSideLeaveForm :items="pendingApplication" />
      </CHDialog>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO, StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({
  staff: Array<StaffDTO>,
  pendingApplication: Array<StaffLeaveDTO>,
  historyApplication: Array<StaffLeaveDTO>,
});

const user = useUser();
const adminAccessPermissionValue = user.value?.role?.adminAccessPermissionValue;

const pKey = 'application-history';
useForm({
  key: pKey,
  url: pKey,
  appearance: {
    header: { title: 'Application History', noTitlePrefix: true },
    footer: false,
  },
});
</script>

<style lang="scss" scoped>
.c-side-attendance {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  .c-section {
    height: 100%;
    overflow: auto;
    flex: 1;
    .section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      .c-application {
        border-bottom: 2px solid $grey-color;
        padding-bottom: 15px;
        padding-top: 5px;
      }
    }
  }
}
</style>
