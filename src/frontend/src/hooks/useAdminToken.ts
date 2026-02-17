import { getSecretParameter } from '../utils/urlParams';

export function useAdminToken() {
  const token = getSecretParameter('caffeineAdminToken');

  return {
    token,
    hasToken: !!token,
  };
}

