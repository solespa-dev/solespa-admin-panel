<template>
  <div>
    <div class="mb-2 d-flex align-center gap-5">
      <Icon
        v-if="precondition?.isAbleToStartTask"
        name="material-symbols:check-circle-rounded"
        class="text-success"
      ></Icon>
      <Icon
        v-else
        name="material-symbols:error-rounded"
        class="text-error"
      ></Icon>
      <div class="font-weight-semibold text-body-2">
        Start Task Pre-condition
      </div>
    </div>
    <div
      class="d-flex text-body-2 gap-10 mb-3"
      v-if="!precondition?.isAbleToStartTask"
    >
      <StaffPortalTaskPreconditionCard
        label="Respond"
        :isOver="overToRespond"
        :target="user?.startTaskPrecondition?.toRespond"
        :current="precondition?.total?.toRespond"
      />
      <StaffPortalTaskPreconditionCard
        label="Photo"
        :isOver="overToPhoto"
        :target="user?.startTaskPrecondition?.toPhoto"
        :current="precondition?.total?.toPhoto"
      />
      <StaffPortalTaskPreconditionCard
        label="Arrange"
        :isOver="overToArrange"
        :target="user?.startTaskPrecondition?.toArrange"
        :current="precondition?.total?.toArrange"
      />
    </div>
    <div
      class="d-flex text-body-2 gap-10"
      v-if="!precondition?.isAbleToStartTask"
    >
      <StaffPortalTaskPreconditionCard
        label="Fulfill"
        :isOver="overToFulfill"
        :target="user?.startTaskPrecondition?.toFulfill"
        :current="precondition?.total?.toFulfill"
      />
      <StaffPortalTaskPreconditionCard
        label="In-Progress + To TU + To QC"
        :isOver="overToIpTuQc"
        :target="user?.startTaskPrecondition?.toIpTuQc"
        :current="precondition?.total?.toIpTuQc"
        lessThan
      >
        <template #current-prepand>
          <span>
            {{ precondition?.total?.inProgress }}
          </span>
          +
          <span>
            {{ precondition?.total?.toTouchUp }}
          </span>
          +
          <span>
            {{ precondition?.total?.toQc }}
          </span>
          =
        </template>
      </StaffPortalTaskPreconditionCard>
    </div>
  </div>
</template>

<script lang="ts" setup>
const user = useUser();

const {
  precondition,
  overToRespond,
  overToPhoto,
  overToArrange,
  overToFulfill,
  overToIpTuQc,
} = useStartTaskPrecondition();
</script>

<style lang="scss" scoped></style>
