<template>
  <CHCard>
    <CHForm :pKey local @submit="handleUpdate" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.terminalIP" label="Terminal IP" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.terminalPort"
          label="Terminal Port"
          required
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<style lang="scss" scoped>
.c-divider {
  width: 100%;
  border-bottom: 1px solid $grey-color;
  margin-bottom: 18px;
}
</style>
<script setup lang="ts">
type TerminalSettingDTO = {
  id?: number;
  terminalIP: string;
  terminalPort: string;
};

const props = defineProps({ item: Object, fixedFields: [Object, String] });

const terminalSetting = useCookieState('terminal-setting', {
  terminalIP: '192.168.100.122',
  terminalPort: 8800,
});

const stack = useStackState();

const pKey = 'terminal-setting';
const { form, setForm, reset } = useForm<TerminalSettingDTO>(
  pKey,
  pKey,
  {},
  { preferences: { title: 'Terminal Settings', mode: 'update' } }
);

watch(terminalSetting, x => setForm(x), { immediate: true });

const snackbar = useSnackbar();

const handleUpdate = () => {
  terminalSetting.value.terminalIP = form.value?.terminalIP;
  terminalSetting.value.terminalPort = form.value?.terminalPort;
  snackbar.success('Terminal Settings Updated');
  stack.pop();
};
</script>
