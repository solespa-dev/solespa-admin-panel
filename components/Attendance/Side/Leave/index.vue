<template>
  <div class="c-side-attendance">
    <CHContainer>
      <h3 class="font-weight-semibold">Pending Application</h3>
    </CHContainer>
    <!-- <CHContainer class="subtitle-2">{{ $dayjs().format("dd DD.MM.YYYY") }}</CHContainer> -->
    <div class="c-section">
      <CHContainer class="section py-0">
        <AttendanceSideLeaveBar :applications="groupedApplication[0]" />
      </CHContainer>
    </div>
    <CHContainer class="mb-2 d-flex justify-end gap-10">
      <CHDialogButton
        text="History"
        width="800"
        :disabled="_isEmpty(data)"
        variant="outlined"
        color="info"
      >
        <CHCard>
          <CHForm :pKey>
            <v-col cols="12" class="py-0">
              <AttendanceSideLeaveBar :applications="groupedApplication[1]" />
            </v-col>
          </CHForm>
        </CHCard>
      </CHDialogButton>
      <CHDialogButton text="Manage" width="800" :disabled="_isEmpty(data)">
        <AttendanceSideLeaveForm
          :items="
            data?.filter(x => x.approvedAt == null && x.rejectedAt == null)
          "
        />
      </CHDialogButton>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO } from '@stealzone/shared';

const props = defineProps({ staff: Array<StaffDTO> });
const branch = useBranchConfig();

const reg = useRefreshState('staff-leave');
const { data } = useCachedGetFetch<any[]>(
  () => `/staff-leave/application/${branch.value?.id}`,
  { watch: [reg.state] }
);

const groupedApplication = computed(() =>
  _partition(data.value, x => x?.approvedAt == null && x?.rejectedAt == null)
);

const pKey = 'application-history';
useForm(
  pKey,
  pKey,
  {},
  {
    preferences: {
      title: 'Application History',
      titleWithoutPrefix: true,
      hideFooter: true,
    },
  }
);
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
