export default defineNuxtRouteMiddleware((to, from) => {
  if (to.path == '/loading') return;

  const dailyLoginDate = useCookie('daily-login-date');
  const dayjs = useDayjs();

  const runtimeConfig = useRuntimeConfig();
  if (runtimeConfig.public.withoutAuth) return;

  const { accessToken, logout } = useAuth();

  if (to.path != '/sign-in') {
    window.sessionStorage.setItem('latestPath', to.path);
    if (accessToken.value === undefined) return navigateTo('/sign-in');
  }

  if (accessToken.value === undefined) return;

  if (dailyLoginDate.value != dayjs().format('YYYY-MM-DD')) {
    logout();
    dailyLoginDate.value = dayjs().format('YYYY-MM-DD');
    return navigateTo('/sign-in');
  }

  const latestPath = window.sessionStorage.getItem('latestPath');
  const userInfo = useUser();

  const canAccessAdminPortal = userInfo.value?.role.canAccessAdminPortal;

  if (to.path == '/sign-in') return navigateTo(latestPath ?? '/');

  if (!canAccessAdminPortal && !to.path.startsWith('/staff-portal'))
    return navigateTo('/staff-portal');

  const staffAPV = userInfo.value?.role?.staffAccessPermissionValue ?? [];
  const adminAPV = userInfo.value?.role?.adminAccessPermissionValue ?? [];

  const params = Object.keys(to.params);

  if (to.path.startsWith('/staff-portal')) {
    if (_isEmpty(staffAPV)) {
      logout();
      navigateTo('/sign-in');
    }
    if (to.path == '/')
      return navigateTo(`/staff-portal/${staffAPV[0].path ?? ''}`);
    const path = to.path.replaceAll('/staff-portal/', '');
    const hasPermission = staffAPV?.find(x => {
      if (!_isEmpty(params))
        return path?.startsWith(x.path) && params.includes(x.param);
      return path?.startsWith(x.path);
    });
    if (hasPermission == null || hasPermission == undefined) {
      if (!_isEmpty(params)) return navigateTo(from.path);

      return navigateTo(`/staff-portal/${staffAPV[0]?.path ?? ''}`);
    }
  } else {
    if (_isEmpty(adminAPV)) {
      logout();
      navigateTo('/sign-in');
    }
    if (to.path == '/') return navigateTo(`/${adminAPV[0]?.path ?? ''}`);
    const path = to?.path?.replaceAll('/', '');
    const hasPermission = adminAPV?.find(x => {
      if (!_isEmpty(params))
        return path?.startsWith(x.path) && params.includes(x.param);
      return path?.startsWith(x.path);
    });

    if (hasPermission == null || hasPermission == undefined) {
      if (!_isEmpty(params)) return navigateTo(from.path);
      return navigateTo(`/${adminAPV[0]?.path ?? ''}`);
    }
  }
});
