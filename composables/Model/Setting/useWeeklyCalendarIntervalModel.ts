export type WeeklyCalendarIntervalEntities = BaseEntities &
  BaseItemEntities & {
    intervalStart: Entity<number>;
    intervalEnd: Entity<number>;
  };

export default function (
  v: Record<string, any> = {}
): Model<WeeklyCalendarIntervalEntities> {
  const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();
  const props = useCoreModel<WeeklyCalendarIntervalEntities>(
    'weekly-calendar-interval',
    e => {
      e.id = { value: 0, formValue: 0 };
      e.intervalStart = {
        value: _clone(weeklyCalendarInterval.value?.intervalStart),
        formValue: null,
      };
      e.intervalEnd = {
        value: _clone(weeklyCalendarInterval.value?.intervalEnd),
        formValue: 23,
      };
    }
  );

  return props;
}
