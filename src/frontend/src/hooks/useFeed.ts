import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type Post } from '../backend';
import { POLLING_INTERVAL_MS } from '../lib/pollingConfig';

export function useFeed() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Post[]>({
    queryKey: ['feed'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getFeed();
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: POLLING_INTERVAL_MS,
    refetchIntervalInBackground: true,
    staleTime: 0, // Always consider data stale to enable polling
  });
}

