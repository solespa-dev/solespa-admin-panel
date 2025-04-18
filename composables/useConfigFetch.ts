export default async function (param: string, defaultValue?: any) {
  const reg = useRefreshState(param);
  const { data } = await useCachedGetFetch<{ value: any }>(
    `configuration/param/${param}`,
    { watch: [reg.state] }
  );
  return computed(() => data.value?.value ?? defaultValue);
}
