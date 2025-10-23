export default () => {
  const user = useUser();

  const keyPrecondition = '/staff/staff-portal/precondition';
  const { data: precondition } = useCachedGetFetch<{
    isAbleToStartTask: Boolean;
    total: {
      toRespond: number;
      toPhoto: number;
      toArrange: number;
      toFulfill: number;
      toIpTuQc: number;
      inProgress: number;
      toTouchUp: number;
      toQc: number;
    };
  }>(keyPrecondition, keyPrecondition, {});

  const overToPhoto = computed(
    () =>
      (precondition.value?.total?.toPhoto ?? 0) >
      (user.value?.startTaskPrecondition?.toPhoto ?? 0)
  );

  const overToRespond = computed(
    () =>
      (precondition.value?.total?.toRespond ?? 0) >
      (user.value?.startTaskPrecondition?.toRespond ?? 0)
  );
  const overToArrange = computed(
    () =>
      (precondition.value?.total?.toArrange ?? 0) >
      (user.value?.startTaskPrecondition?.toArrange ?? 0)
  );
  const overToFulfill = computed(
    () =>
      (precondition.value?.total?.toFulfill ?? 0) >
      (user.value?.startTaskPrecondition?.toFulfill ?? 0)
  );
  const overToIpTuQc = computed(
    () =>
      (precondition.value?.total?.toIpTuQc ?? 0) >=
      (user.value?.startTaskPrecondition?.toIpTuQc ?? 0)
  );

  return {
    precondition,
    overToPhoto,
    overToRespond,
    overToArrange,
    overToFulfill,
    overToIpTuQc,
  };
};
