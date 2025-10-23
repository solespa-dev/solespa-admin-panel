import type {
  BranchDTO,
  CourierCompanyDTO,
  CourierDTO,
  CustomerDTO,
  PaymentMethodDTO,
  PromotionCodeDTO,
  RackDTO,
  RackRowDTO,
  RoleDTO,
  ServiceCategoryDTO,
  ServiceDTO,
  StaffDTO,
  StaffWorkingHourGroupDTO,
} from '@stealzone/shared';

export const useBranchOptions = (options?: OptionsOptions) =>
  useOptions<BranchDTO[]>('branch', options);
// export const useStaffOptions = (options?: OptionsOptions) =>
//   useOptions<StaffDTO[]>('staff', options);
export const useCustomerOptions = (options?: OptionsOptions) =>
  useOptions<CustomerDTO[]>('customer', options);

export const usePaymentMethodOptions = (options?: OptionsOptions) =>
  useOptions<PaymentMethodDTO[]>('payment-method', options);

export const useServiceOptions = (options?: OptionsOptions) =>
  useOptions<ServiceDTO[]>('service', options);

export const useServiceCategoryOptions = (options?: OptionsOptions) =>
  useOptions<ServiceCategoryDTO[]>('service-category', options);

export const useCourierOptions = (options?: OptionsOptions) =>
  useOptions<CourierDTO[]>('courier', options);
export const usePromotionCodeOptions = (options?: OptionsOptions) =>
  useOptions<PromotionCodeDTO[]>('promotion-code', options);

export const useStaffWorkingHourGroupOptions = (options?: OptionsOptions) =>
  useOptions<StaffWorkingHourGroupDTO[]>('staff-working-hour-group', options);
export const useRoleOptions = (options?: OptionsOptions) =>
  useOptions<RoleDTO[]>('role', options);

export const useCourierCompanyOptions = (options?: OptionsOptions) =>
  useOptions<CourierCompanyDTO[]>('courier-company', options);
export const useStaffReportOptions = (options?: OptionsOptions) =>
  useOptions<StaffDTO[]>('staff/report', options);
export const useWorkingHourStaffOptions = (options?: OptionsOptions) =>
  useOptions<StaffDTO[]>('staff/has-working-hour', options);

export const useTodayValidStaffOptions = (options?: OptionsOptions) =>
  useOptions<StaffDTO[]>('staff/today-valid', options);
export const usePeriodValidStaffOptions = (options?: OptionsOptions) =>
  useOptions<StaffDTO[]>('staff/period-valid', options);

export const useStaffSoldByOptions = (options?: OptionsOptions) =>
  useOptions<StaffDTO[]>('staff/sold-by', options);

export const useExpressTypeOptions = () =>
  useOptions<{ id: number; optionName: string }[]>('service/express-type');

export const useRackOptions = (options?: OptionsOptions) =>
  useOptions<RackDTO[]>('rack', options);

export const useRackRowOptions = (options?: OptionsOptions) =>
  useOptions<RackRowDTO[]>('rack-row', options);

export const leaveTypeOptions = [
  'Annual Leave',
  'Unpaid Leave',
  'Offday Switching',
];

export const purchaseMethodOptions = ['Cash', 'Card', 'E-Wallet', 'Duitnow'];

export const adminAccessPermissionOptions = [
  { id: 1, optionName: 'Dashboard', path: 'dashboard' },
  { id: 2, optionName: 'Point of Sale', path: 'point-of-sale' },
  { id: 3, optionName: 'Order', path: 'order' },
  { id: 33, optionName: 'Order Detail', path: 'order', param: 'id' },
  { id: 4, optionName: 'Schedule', path: 'staff-schedule' },
  { id: 5, optionName: 'Attendance - View Only', path: 'attendance' },
  { id: 55, optionName: 'Attendance - Master', path: 'attendance' },
  { id: 6, optionName: 'Pending List', path: 'pending-list' },
  { id: 7, optionName: 'Report', path: 'report' },
  { id: 8, optionName: 'Customer', path: 'customer' },
  { id: 9, optionName: 'Staff', path: 'staff' },
  { id: 10, optionName: 'Service', path: 'service' },
  { id: 11, optionName: 'Promotion', path: 'promotion' },
  { id: 12, optionName: 'Settings', path: 'setting' },
  { id: 13, optionName: 'Shipment', path: 'shipment' },
  { id: 14, optionName: 'Rack', path: 'rack' },
];

export const staffAccessPermissionOptions = [
  { id: 0, optionName: 'Dashboard', path: 'dashboard' },
  { id: 1, optionName: 'Task', path: 'task' },
  { id: 11, optionName: 'Task Detail', path: 'task', param: 'id' },
  { id: 2, optionName: 'Order Planner', path: 'order-planner' },
  {
    id: 22,
    optionName: 'Touch Up Detail',
    path: 'pending/complete',
    param: 'id',
  },
  {
    id: 23,
    optionName: 'QC Detail',
    path: 'pending/qc',
    param: 'id',
  },
  { id: 3, optionName: 'Attendance', path: 'attendance' },
  { id: 4, optionName: 'Profile', path: 'profile' },
  { id: 5, optionName: 'Leader QC', path: 'qc' },
  { id: 55, optionName: 'Leader QC Detail', path: 'qc', param: 'id' },
];

export const dayOptions = [
  { id: 1, optionName: 'Mon' },
  { id: 2, optionName: 'Tue' },
  { id: 3, optionName: 'Wed' },
  { id: 4, optionName: 'Thu' },
  { id: 5, optionName: 'Fri' },
  { id: 6, optionName: 'Sat' },
  { id: 7, optionName: 'Sun' },
];

export const monthOptions = [
  { id: 0, optionName: 'January' },
  { id: 1, optionName: 'February' },
  { id: 2, optionName: 'March' },
  { id: 3, optionName: 'April' },
  { id: 4, optionName: 'May' },
  { id: 5, optionName: 'June' },
  { id: 6, optionName: 'July' },
  { id: 7, optionName: 'August' },
  { id: 8, optionName: 'September' },
  { id: 9, optionName: 'October' },
  { id: 10, optionName: 'November' },
  { id: 11, optionName: 'December' },
];

export const genderOptions = ['Male', 'Female'];

export const stateOptions = [
  'Perlis',
  'Kedah',
  'Penang',
  'Perak',
  'Selangor',
  'Negeri Sembilan',
  'Malacca',
  'Johore',
  'Kelantan',
  'Terengganu',
  'Pahang',
];
