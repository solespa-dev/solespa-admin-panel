<template>
  <CHPage :pKey hide-header>
    <div class="h-100 overflow-hidden d-flex flex-column">
      <StaffTaskSectionTab v-model="sectionTabIndex" />
      <div class="c-schedule pt-1">
        <v-fade-transition hide-on-leave>
          <StaffTaskCurrent
            v-if="!_isEmpty(staffOptions) && sectionTabIndex == 0"
            :staffOptions
          />
          <StaffTaskPrevious
            v-else-if="!_isEmpty(staffOptions) && sectionTabIndex == 1"
            :staffOptions
          />
          <div v-else class="title-2 d-flex align-center justify-center h-100">
            Please create staff account for this branch
          </div>
        </v-fade-transition>
      </div>
    </div>
  </CHPage>
</template>

<script lang="ts" setup>
useHead({ title: 'Staff Schedule' });

const branch = useBranchConfig();

const sectionTabIndex = ref(0);

const { pKey } = usePage({ key: 'schedule' });

const { data: staffOptions } = await useWorkingHourStaffOptions({
  filter: () => ({ branch: { id: branch.value?.id } }),
});
</script>

<style lang="scss">
.c-schedule {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;

  background-color: white;
  padding-top: 20px;
  flex: 1;
  width: 100%;
  border-top-right-radius: $primary-border-radius;
  border-bottom-left-radius: $primary-border-radius;
  border-bottom-right-radius: $primary-border-radius;

  .c-action {
    .prepend {
      display: flex;
      align-items: center;
      @extend .title-3;
      width: fit-content;
      white-space: nowrap;
      * {
        @extend .title-3;
        color: black;
        .v-field__input {
          padding: 0;
          padding-left: 5px;
          text-decoration: underline;
        }
      }
    }
  }
}
</style>
