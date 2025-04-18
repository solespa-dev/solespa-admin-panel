type StaffTaskStatus = 'Complete' | 'Touch Up' | 'In Progress' | 'Pending';
type OrderItemStatus =
  | 'Complete'
  | 'Pending Collection'
  | 'Ready For QC'
  | 'In Progress'
  | 'Pending';
type OrderStatus =
  | 'Canceled'
  | 'In Progress'
  | 'Complete'
  | 'Pending Collection'
  | 'Pending Ship'
  | 'Shipping'
  | 'Pending';

type StatusValue<T> = { value: T; type: string };
const statusBuilder =
  <T extends string>(lib: Record<string, StatusValue<T>>) =>
  (status: T) => {
    return lib[status] ?? { value: status, type: 'empty' };
  };

const staffTasklib: Record<StaffTaskStatus, StatusValue<StaffTaskStatus>> = {
  Complete: { value: 'Complete', type: 'success' },
  'Touch Up': { value: 'Touch Up', type: 'info' },
  'In Progress': { value: 'In Progress', type: 'warning' },
  Pending: { value: 'Pending', type: 'pending' },
};

const orderItemLib: Record<OrderItemStatus, StatusValue<OrderItemStatus>> = {
  Complete: { value: 'Complete', type: 'success' },
  'Pending Collection': { value: 'Pending Collection', type: 'success' },
  'Ready For QC': { value: 'Ready For QC', type: 'primary' },
  'In Progress': { value: 'In Progress', type: 'warning' },
  Pending: { value: 'Pending', type: 'pending' },
};

const orderLib: Record<OrderStatus, StatusValue<OrderStatus>> = {
  Canceled: { value: 'Canceled', type: 'error' },
  'Pending Collection': { value: 'Pending Collection', type: 'light-green' },
  'In Progress': { value: 'In Progress', type: 'warning' },
  Complete: { value: 'Complete', type: 'success' },
  Pending: { value: 'Pending', type: 'pending' },
  'Pending Ship': { value: 'Pending Ship', type: 'teal' },
  Shipping: { value: 'Shipping', type: 'dangerous' },
};

export default () => {
  return {
    staffTaskConvertor: statusBuilder<StaffTaskStatus>(staffTasklib),
    orderItemConvertor: statusBuilder<OrderItemStatus>(orderItemLib),
    orderConvertor: statusBuilder<OrderStatus>(orderLib),
  };
};
