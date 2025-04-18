export const useWeeklyCalendarIntervalConfig = () =>
  useCookieState('weekly-calendar-interval', {
    intervalStart: 9,
    intervalEnd: 23,
  });
