export type TerminalSettingEntities = BaseEntities & {
  terminalIP: Entity<string>;
  terminalPort: Entity<number>;
};

export default function (
  v: Record<string, any> = {}
): Model<TerminalSettingEntities> {
  const terminalSetting = useCookieState('terminal-setting');
  const props = useCoreModel<TerminalSettingEntities>('terminal-setting', e => {
    e.id = { value: 0, formValue: 0 };
    e.terminalIP = {
      value: _clone(terminalSetting.value?.terminalIP),
      formValue: '192.168.100.122',
    };
    e.terminalPort = {
      value: _clone(terminalSetting.value?.terminalPort),
      formValue: 8800,
    };
  });

  return props;
}
