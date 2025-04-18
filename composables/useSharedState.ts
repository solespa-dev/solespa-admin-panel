import type {
  ConfigurationExpressFeeDTO,
  ConfigurationMembershipPriceDTO,
  ConfigurationQCIntervalDTO,
  StaffDTO,
} from '@stealzone/shared';

const setupConfigurationState = <T>(url: string, fetch?: boolean) => {
  const state = useState<T | null>(`shared-state-${url}`, () => null);
  if (fetch) {
    const reg = useRefreshState(url);
    const { data } = useCachedGetFetch(url, { watch: [reg.state] });
    state.value = data.value as T;
    watch(data, x => (state.value = x as T), { deep: true });
  }
  return state;
};

export default (fetch?: boolean) => {
  const qcInterval = setupConfigurationState<ConfigurationQCIntervalDTO>(
    '/configuration/qc-interval',
    fetch
  );
  const membershipPrice =
    setupConfigurationState<ConfigurationMembershipPriceDTO>(
      '/configuration/membership-price',
      fetch
    );
  const expressPrices = setupConfigurationState<ConfigurationExpressFeeDTO>(
    '/configuration/express-price',
    fetch
  );
  const staffOptions = setupConfigurationState<StaffDTO[]>('/staff/options');

  return { qcInterval, membershipPrice, expressPrices, staffOptions };
};

export const usePromotionPoint = () => {
  const reg = useRefreshState('promotion-point');
  const state = useState<any>('promotion-point', () => null);
  if (state.value == null) {
    const { data } = useCachedGetFetch('promotion-point', {
      query: { limit: -1 },
      watch: [reg.state],
    });
    state.value = data.value;
    watch(
      () => data,
      x => (state.value = data.value),
      { deep: true }
    );
  }
  return state;
};
