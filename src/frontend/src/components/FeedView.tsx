import { useFeed } from '../hooks/useFeed';
import PostCard from './PostCard';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

export default function FeedView() {
  const { data: posts, isLoading, isError, error, refetch, isFetching } = useFeed();

  if (isLoading) {
    return (
      <div className="feed-container">
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading feed...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="feed-container">
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="text-center max-w-md">
            <h3 className="text-lg font-semibold text-destructive mb-2">Failed to load feed</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {error instanceof Error ? error.message : 'An unexpected error occurred'}
            </p>
            <Button onClick={() => refetch()} variant="outline" className="rounded-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="feed-container">
        <div className="flex flex-col items-center justify-center py-12 gap-6">
          <img
            src="/assets/generated/empty-feed-illustration.dim_1200x600.png"
            alt="Empty feed"
            className="w-full max-w-md rounded-2xl opacity-80"
          />
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
            <p className="text-muted-foreground">
              Check back soon for new content!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-container">
      {/* Subtle polling indicator */}
      {isFetching && !isLoading && (
        <div className="fixed top-20 right-4 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 shadow-sm">
          <Loader2 className="w-3 h-3 animate-spin" />
          Updating...
        </div>
      )}

      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

