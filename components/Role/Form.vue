<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`courier-company/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
        </div>
      </template>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Role Name" required />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputAutocomplete
          v-model="form.adminAccessPermission"
          label="Admin Access Permission"
          :options="adminAccessPermissionOptions"
          :disabled="!form.canAccessAdminPortal"
          :return-object="false"
          multiple
        />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputAutocomplete
          v-model="form.staffAccessPermission"
          label="Staff Access Permission"
          :options="staffAccessPermissionOptions"
          :return-object="false"
          multiple
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHFormSection title="Involving">
          <v-col cols="12" sm="4" class="col">
            <CHInputSwitch
              v-model="form.involveAttendance"
              label="Involve Attendance"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="4" class="col">
            <CHInputSwitch
              v-model="form.involveSoldBy"
              label="Involve SoldBy"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="4" class="col">
            <CHInputSwitch
              v-model="form.involveReporting"
              label="Involve Reporting"
              hide-details
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12" class="col">
        <CHFormSection title="Access Control" class="my-4">
          <v-col cols="12" sm="4" class="col">
            <CHInputSwitch
              v-model="form.canAccessAdminPortal"
              label="Admin Portal Access"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="4" class="col">
            <CHInputSwitch
              v-model="form.isQCMaster"
              label="Quality Check Manage"
              hide-details
            />
          </v-col>
        </CHFormSection>
      </v-col>

      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { RoleDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'role';
const { form, setForm, reset } = useForm<RoleDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { active: true },
});

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
