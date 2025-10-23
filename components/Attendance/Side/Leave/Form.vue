<template>
  <CHCard>
    <CHForm :ch-key="pKey">
      <v-col cols="12">
        <div class="c-application">
          <div
            v-if="_isEmpty(props?.items)"
            class="d-flex align-center justify-center text-disabled text-body-1"
          >
            No Pending Application
          </div>
          <div class="application" v-for="app in props?.items" :key="app?.id">
            <div class="prepend">
              <div class="d-flex gap-15">
                <div class="title-3 mb-2">{{ app?.staff?.name }}</div>
                <CoreChip
                  class="title-4 mb-1"
                  small
                  :type="getChipType(app.type)"
                >
                  {{ app?.type }}
                </CoreChip>
              </div>
              <div class="text-body-2">
                <span class="title-4 mr-2">Apply :</span>
                <span>
                  {{
                    (app?.dates as StaffLeaveDateDTO[])
                      ?.map(x => $dayjs(x.date).format('DD.MM.YYYY (dddd)'))
                      ?.join(', ')
                  }}
                </span>
                <span v-if="app?.startTime" class="ml-2">
                  {{ app?.startTime }} - {{ app?.endTime }}
                </span>
              </div>
              <div v-if="app?.switchFrom">
                <span class="title-4 mr-2">Switch From:</span>
                <span class="text-body-2">
                  {{ $dayjs(app?.switchFrom).format('DD.MM.YYYY (dddd)') }}
                </span>
              </div>
              <div>
                <span class="title-4 mr-2">Reason:</span>
                <span class="text-body-2">{{ app?.reason }}</span>
              </div>
            </div>
            <div class="d-flex gap-10 justify-end">
              <CHButton @click.once="handleReject(app)" color="error">
                Reject
              </CHButton>
              <CHButton @click.once="handleApprove(app)">Approve</CHButton>
            </div>
          </div>
        </div>
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-application {
  display: flex;
  flex-direction: column;
  gap: 15px;
  .application {
    display: flex;
    background-color: $grey-color;
    justify-content: space-between;
    padding: 18px 20px;
    flex-direction: column;
    gap: 15px;
    border-radius: $secondary-border-radius;
    @media screen and (min-width: 560px) {
      border-radius: $primary-border-radius;
      flex-direction: row;
      align-items: center;
      padding: 24px 28px;
    }
  }
}
</style>
<script setup lang="ts">
import type { StaffLeaveDateDTO, StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({
  items: { type: Array<StaffLeaveDTO>, default: [] },
});

const getChipType = (type: string) => {
  if (type == 'Annual Leave') return 'error';
  if (type == 'Unpaid Leave') return 'warning';
};

const handleReject = (app: StaffLeaveDTO) =>
  usePatchFetch(`/staff-leave/reject/${app.id}`);
const handleApprove = (app: StaffLeaveDTO) =>
  usePatchFetch(`/staff-leave/approve/${app.id}`);

const stack = useStackState();

watch(
  () => props.items,
  x => {
    if (_isEmpty(x)) stack.pop();
  }
);

const pKey = 'application-manage';
useForm({
  key: pKey,
  url: pKey,
  appearance: {
    header: { title: 'Leave Application', noTitlePrefix: true },
    footer: false,
  },
});
</script>
