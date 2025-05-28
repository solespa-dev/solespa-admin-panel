import {
  OrderStatus,
  OrderItemStatus,
  StaffTaskStatus,
} from '../../../shared/constraints/index';

type StatusValue = { value: string; type: string };
const statusBuilder =
  <T extends string>(lib: Record<string, StatusValue>) =>
  (status: T) => {
    return lib[status] ?? { value: status, type: 'empty' };
  };

const staffTasklib: Record<StaffTaskStatus, StatusValue> = {
  [StaffTaskStatus.COMPLETED]: { value: 'Complete', type: 'success' },
  [StaffTaskStatus.TOUCH_UP]: { value: 'Touch Up', type: 'info' },
  [StaffTaskStatus.IN_PROGRESS]: { value: 'In Progress', type: 'warning' },
  [StaffTaskStatus.PENDING]: { value: 'Pending', type: 'pending' },
};

const orderItemLib: Record<OrderItemStatus, StatusValue> = {
  [OrderItemStatus.COMPLETED]: { value: 'Complete', type: 'success' },
  [OrderItemStatus.PENDING_PICKUP]: {
    value: 'Pending Collection',
    type: 'success',
  },
  [OrderItemStatus.PENDING_QC]: { value: 'Ready For QC', type: 'primary' },
  [OrderItemStatus.IN_PROGRESS]: { value: 'In Progress', type: 'warning' },
  [OrderItemStatus.PENDING]: { value: 'Pending', type: 'pending' },
  [OrderItemStatus.TOUCH_UP]: { value: 'Touch Up', type: 'info' },
  [OrderItemStatus.PENDING_SHIPPING]: { value: 'Pending Ship', type: 'teal' },
};

const orderItemStatusOptions = [
  { id: OrderItemStatus.PENDING, optionName: 'Pending' },
  { id: OrderItemStatus.IN_PROGRESS, optionName: 'In Progress' },
  { id: OrderItemStatus.TOUCH_UP, optionName: 'Touch Up' },
  { id: OrderItemStatus.PENDING_QC, optionName: 'Ready For QC' },
  { id: OrderItemStatus.PENDING_PICKUP, optionName: 'Pending Collection' },
  { id: OrderItemStatus.PENDING_SHIPPING, optionName: 'Pending Ship' },
];

const orderLib: Record<OrderStatus, StatusValue> = {
  [OrderStatus.PENDING]: { value: 'Pending', type: 'pending' },
  [OrderStatus.IN_PROGRESS]: { value: 'In Progress', type: 'warning' },
  [OrderStatus.TOUCH_UP]: { value: 'Touch Up', type: 'info' },
  [OrderStatus.PENDING_QC]: { value: 'Ready For QC', type: 'primary' },
  [OrderStatus.PENDING_PICKUP]: {
    value: 'Pending Collection',
    type: 'light-green',
  },
  [OrderStatus.PENDING_SHIPPING]: { value: 'Pending Ship', type: 'teal' },
  [OrderStatus.SHIPPING]: { value: 'Shipping', type: 'dangerous' },
  [OrderStatus.COMPLETED]: { value: 'Complete', type: 'success' },
  [OrderStatus.CANCELED]: { value: 'Canceled', type: 'error' },
};

export default () => {
  return {
    staffTaskConvertor: statusBuilder<StaffTaskStatus>(staffTasklib),
    orderItemConvertor: statusBuilder<OrderItemStatus>(orderItemLib),
    orderConvertor: statusBuilder<OrderStatus>(orderLib),
    orderItemStatusOptions,
  };
};
