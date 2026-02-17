import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ExternalBlob } from '../backend';

export function useCreatePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ content, media }: { content: string; media: ExternalBlob[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPost(content, media);
    },
    onSuccess: () => {
      // Invalidate and refetch feed
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });

  return {
    createPost: (content: string, media: ExternalBlob[]) =>
      mutation.mutateAsync({ content, media }),
    isCreating: mutation.isPending,
    createError: mutation.error,
  };
}

