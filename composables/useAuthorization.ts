export default async function () {
  const userInfo = useUserInfo();
  const runtimeConfig = useRuntimeConfig();

  // Fetch User Info ------------------------------------------------------------------
  const infoPath = (runtimeConfig?.public?.accountInfoPath as string) ?? `/admin/info`;

  const adminAccessPermissionOptions = useAdminAccessPermissionOptions();
  const staffAccessPermissionOptions = useStaffAccessPermissionOptions();

  if (userInfo.value === undefined) {
    const reg = useRefreshState((runtimeConfig?.public?.userStateKey as string) ?? "user");
    const { data } = await useGetFetch(infoPath, { watch: [reg.state] });

    const _data = {
      ...(data.value ?? {}),
      role: data.value?.role ?? { adminAccessPermission: [], staffAccessPermission: [] },
    };

    if (_data.role) {
      const adminAccessPermission = _data?.role?.adminAccessPermission;
      if (adminAccessPermission)
        _data.role.adminAccessPermission = (adminAccessPermission ?? []).map((x) =>
          _pick(
            adminAccessPermissionOptions.find((y) => y.id === x),
            ["path", "param"]
          )
        );
      const staffAccessPermission = _data?.role?.staffAccessPermission;

      if (staffAccessPermission)
        _data.role.staffAccessPermission = (staffAccessPermission ?? []).map((x) =>
          _pick(
            staffAccessPermissionOptions.find((y) => y.id === x),
            ["path", "param"]
          )
        );
    }

    userInfo.value = (_data as UserInfo) ?? {};
  }

  // Page Auth ------------------------------------------------------------------
  const navigationList = (runtimeConfig.public?.navigation ?? []) as Array<Record<string, any>>;
  const navigations = computed(() => navigationList.filter((x) => canAccessPage(x.value)));

  // 100: Access Page
  // 200: View Table
  // 300: Create
  // 400: Update
  // 500: Delete

  const role = computed<Record<string, any>>(() => userInfo.value?.role ?? {});

  const staffAccessPermission = userInfo.value?.role?.staffAccessPermission;
  const adminAccessPermission = userInfo.value?.role?.adminAccessPermission;

  // const route = useRoute();

  const canAccessPage = (path: string, params: string) => {
    // const params = Object.keys(route.params);
    if (path.startsWith("/staff-portal")) {
      const _path = path.replace("/staff-portal/", "");
      const hasPermission = staffAccessPermission?.find((x) => {
        if (!_isEmpty(params)) return _path?.startsWith(x?.path) && params.includes(x?.param);
        return _path?.startsWith(x?.path);
      });
      return hasPermission != null && hasPermission != undefined;
    } else {
      const _path = path.replace("/", "");
      const hasPermission = adminAccessPermission?.find((x) => {
        if (!_isEmpty(params)) return _path?.startsWith(x?.path) && params.includes(x?.param);
        return _path?.startsWith(x?.path);
      });
      return hasPermission != null && hasPermission != undefined;
    }
  };

  const canEditPage = (path: string) => {
    const pagePermission = role.value[`${_camelCase(path)}PagePermission`];
    return pagePermission ? pagePermission.includes(200) : true;
  };

  return {
    canAccessPage,
    navigations,
    ..._pick(role.value, ["canAccessAdminPortal", "isQCMaster"]),
  };
}
