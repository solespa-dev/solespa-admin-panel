import type { StaffDTO } from '@stealzone/shared';

export default function () {
  return useState<StaffDTO | undefined>('user-info', () => undefined);
}
