export default () => {
  const user = useUser();

  const staffAccessPermission = user.value?.role?.staffAccessPermissionValue;
  const adminAccessPermission = user.value?.role?.adminAccessPermissionValue;

  const canAccessPage = (path: string, params?: string) => {
    // const params = Object.keys(route.params);
    if (path.startsWith('/staff-portal')) {
      const _path = path.replace('/staff-portal/', '');
      const hasPermission = staffAccessPermission?.find(x => {
        if (!_isEmpty(params))
          return _path?.startsWith(x?.path) && params!.includes(x?.param);
        return _path?.startsWith(x?.path);
      });
      return hasPermission != null && hasPermission != undefined;
    } else {
      const _path = path.replace('/', '');
      const hasPermission = adminAccessPermission?.find(x => {
        if (!_isEmpty(params))
          return _path?.startsWith(x?.path) && params!.includes(x?.param);
        return _path?.startsWith(x?.path);
      });
      return hasPermission != null && hasPermission != undefined;
    }
  };

  return { canAccessPage };
};
