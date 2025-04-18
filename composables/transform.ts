export enum OrderStatus {
  PENDING = 'P ',
  IN_PROGRESS = 'IP',
  READY_FOR_PICKUP = 'RP',
  READY_FOR_SHIPPING = 'RS',
  SHIPPING = 'S ',
  COMPLETED = 'C ',
  CANCELED = 'CA',
}

import type { Dayjs } from 'dayjs';

type TransformProps = [
  value: number | CoreOptions | Array<number | CoreOptions>,
  formFormat?: boolean,
];
export const useDaysTransform = (...[value, formFormat]: TransformProps) => {
  const options = useDayOptions();

  const process = (v: number | CoreOptions) =>
    _isObject(v) ? (v as CoreOptions).id : options.find(x => x.id === v);

  if (_isArray(value)) return value.map(x => process(x));
};

export const useEventTransform = (x: Model<StaffWorkingHourEntities>) => {
  const dayjs = useDayjs();
  const dates = new Array(7).fill(0).map((_, i) => dayjs().weekday(i));

  const dateSelected = (x.days ?? []).map((i: CoreOptions | number) => [
    x.id,
    dates[+((i as CoreOptions)?.id ?? i) - 1],
  ]) as [number | string, Dayjs][];
  const func = ([id, date]: [number | string, Dayjs]) => {
    let start, end;
    if (x.startedAt) {
      const startTime = x.startedAt?.split(':');
      start = date.clone().hour(startTime[0]).minute(startTime[1]).toDate();
    }
    if (x.endedAt) {
      const endTime = x.endedAt?.split(':');
      end = date.clone().hour(endTime[0]).minute(endTime[1]).toDate();
    }

    if (dayjs(end).diff(dayjs(start)) == 0) return {};

    if (start && end) return { id, start, end, color: 'blue' };
  };

  return dateSelected?.map(x => func(x));
};

export const useStaffTaskTransform = (x: Model<StaffTaskEntities>) => {
  return {
    ...x,
    start: new Date(x.estStartedAt),
    end: new Date(x.estEndedAt),
    color: 'blue',
  };
};

export const orderStatusTransform = (status: string) => {
  console.log(status);
  switch (status) {
    case OrderStatus.CANCELED:
      return 'Canceled';
    case OrderStatus.SHIPPING:
      return 'Shipping';
    case OrderStatus.COMPLETED:
      return 'Complete';
    case OrderStatus.READY_FOR_PICKUP:
      return 'Pending Collection';
    case OrderStatus.READY_FOR_SHIPPING:
      return 'Pending Ship';
    case OrderStatus.IN_PROGRESS:
      return 'In Progress';
    default:
      return 'Pending';
  }
};
