export const useBranchConfig = () => useCookieState('branch');

export const useWeeklyCalendarIntervalConfig = () =>
  useCookieState('storage-weekly-calendar-interval', {
    intervalStart: 11,
    intervalEnd: 21,
  });

export const useTerminalConfig = () =>
  useCookieState('terminal-setting', {
    terminalIP: '192.168.100.49',
    terminalPort: 8800,
  });

export const usePenaltyLimitConfig = () => useCookieState('penaltyLimit', 2);
