export default function () {
  const { canAccessPage } = useTempPermission();
  return useCoreNavigation(
    [
      {
        name: 'Dashboard',
        path: '/dashboard',
        icon: 'material-symbols:dashboard-rounded',
      },
      {
        name: 'Point of Sale',
        path: '/point-of-sale',
        icon: 'material-symbols:point-of-sale-rounded',
      },
      {
        name: 'Order',
        path: '/order',
        icon: 'material-symbols:order-approve-rounded',
      },
      {
        name: 'Schedule',
        path: '/staff-schedule',
        icon: 'material-symbols:auto-schedule-outline-rounded',
      },
      {
        name: 'Attendance',
        path: '/attendance',
        icon: 'material-symbols:calendar-month-outline-rounded',
      },
      {
        name: 'Pending List',
        path: '/pending-list',
        icon: 'material-symbols:pending-actions-rounded',
      },
      {
        name: 'Shipment',
        path: '/shipment',
        icon: 'material-symbols:delivery-truck-speed-outline-rounded',
      },
      {
        name: 'Rack',
        path: '/rack',
        icon: 'material-symbols:shelves-outline-rounded',
      },
      {
        name: 'Customer',
        path: '/customer',
        icon: 'material-symbols:group-search-outline-rounded',
      },
      {
        name: 'Staff',
        path: '/staff',
        icon: 'material-symbols:article-person-outline-rounded',
      },
      {
        name: 'Service',
        path: '/service',
        icon: 'material-symbols:cleaning-services-rounded',
      },
      {
        name: 'Promotion',
        path: '/promotion',
        icon: 'material-symbols:percent-rounded',
      },
      {
        name: 'Report',
        path: '/report',
        icon: 'material-symbols:table-chart-view-outline-rounded',
      },
      {
        name: 'Settings',
        path: '/setting',
        icon: 'material-symbols:settings-outline-rounded',
      },
    ]?.filter(x => canAccessPage(x.path?.replace('/', '')))
  );
}
