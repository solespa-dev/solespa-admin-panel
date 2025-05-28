<template>
  <CHCard>
    <CHForm :ch-key="pKey" local @submit="handleUpdate" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.trim="form.terminalIP"
          label="Terminal IP"
          required
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.trim="form.terminalPort"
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

const terminalSetting = useTerminalConfig();

const stack = useStackState();

const pKey = 'terminal-setting';
const { form, setForm, reset } = useForm<TerminalSettingDTO>({
  key: pKey,
  url: pKey,
  mode: 'update',
  appearance: { header: { title: 'Terminal Settings' } },
});

watch(terminalSetting, x => setForm(x), { immediate: true });

const snackbar = useSnackbar();

const handleUpdate = () => {
  terminalSetting.value = {};
  terminalSetting.value.terminalIP = form.value?.terminalIP;
  terminalSetting.value.terminalPort = form.value?.terminalPort;
  snackbar.success('Terminal Settings Updated');
  stack.pop();
};
</script>
