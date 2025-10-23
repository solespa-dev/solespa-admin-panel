<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`role/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
          <v-divider v-if="form.id" vertical class="ml-2 mr-3"></v-divider>
          <CHInputSwitch
            v-model="form.active"
            label="Active"
            hide-details
            density="compact"
          />
        </div>
      </template>

      <v-col cols="12" md="5">
        <CHInputText v-model="form.name" label="Role Name" required />
      </v-col>
      <v-col cols="12" md="7">
        <CHInputSelect
          label="Involving"
          multiple
          v-model="involving"
          :options="involvingOption"
          :return-object="false"
        />
      </v-col>

      <v-col cols="12">
        <v-divider class="mt-0"></v-divider>
        <div class="d-flex justify-space-between align-center mt-3 mb-2">
          <div>
            <div class="text-caption">Admin Panel</div>
            <h4>Access Control</h4>
          </div>
          <CHInputSwitch
            v-model="form.canAccessAdminPortal"
            label="Can Access"
            hide-details
            :hide-label="smAndDown"
          />
        </div>
      </v-col>
      <v-col cols="12">
        <CHInputAutocomplete
          v-model="form.adminAccessPermission"
          label="Page Access"
          :options="adminAccessPermissionOptions"
          :disabled="!form.canAccessAdminPortal"
          :return-object="false"
          multiple
          hide-details
        />
      </v-col>

      <v-col cols="12" sm="6">
        <CHInputSelect
          v-model="form.attendancePermission"
          label="Attendance Permission"
          hide-details
          :disabled="!form.canAccessAdminPortal"
          :options="attendancePermissionOptions"
          :return-object="false"
        />
      </v-col>

      <v-col cols="12" sm="6">
        <CHInputSelect
          v-model="form.reportPermission"
          label="Report Permission"
          hide-details
          :disabled="!form.canAccessAdminPortal"
          :options="reportPermissionOptions"
          :return-object="false"
        />
      </v-col>

      <v-col cols="12" sm="4">
        <CHInputSwitch
          v-model="form.hidePrice"
          label="Hide Price"
          hide-details
          :disabled="!form.canAccessAdminPortal"
        />
      </v-col>

      <v-col cols="12">
        <v-divider class="mt-2"></v-divider>
        <div class="d-flex justify-space-between align-center mt-4 mb-2">
          <div>
            <div class="text-caption">Staff Portal</div>
            <h4>Access Control</h4>
          </div>
        </div>
      </v-col>

      <v-col cols="12">
        <CHInputAutocomplete
          v-model="form.staffAccessPermission"
          label="Staff Access Permission"
          :options="staffAccessPermissionOptions"
          :return-object="false"
          hide-details
          multiple
        />
      </v-col>

      <v-col cols="12" sm="4">
        <CHInputSwitch
          v-model="form.isQCMaster"
          label="Quality Check Manage"
          hide-details
        />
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
  defaultValue: {
    active: true,
    attendancePermission: 'A',
    reportPermission: 'A',
    hidePrice: false,
  },
  appearance: { header: { title: 'Role & Permission' } },
});

const { smAndDown } = useMediaQuery();

const attendancePermissionOptions = [
  { id: 'A', optionName: 'Admin - All' },
  { id: 'M', optionName: 'Manager - Disallow popup QR' },
  { id: 'I', optionName: 'Ipad - Allow popup QR and show attendance today' },
];
const reportPermissionOptions = [
  { id: 'A', optionName: 'Admin - All' },
  {
    id: 'M',
    optionName: 'Manager - Performance only & hide all price related info',
  },
];

const involvingOption = ['Attendance', 'SoldBy', 'Reporting'];
const involving = computed({
  get: () => {
    const x = [];
    if (form.value.involveAttendance) x.push('Attendance');
    if (form.value.involveSoldBy) x.push('SoldBy');
    if (form.value.involveReporting) x.push('Reporting');
    return x;
  },
  set: (x: string[]) => {
    form.value.involveAttendance = x.includes('Attendance');
    form.value.involveSoldBy = x.includes('SoldBy');
    form.value.involveReporting = x.includes('Reporting');
  },
});

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
