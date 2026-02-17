import { type Post } from '../backend';
import MediaRenderer from './MediaRenderer';
import { Clock } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formattedDate = new Date(Number(post.timestamp) / 1_000_000).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <article className="post-card">
      {/* Media */}
      {post.media && post.media.length > 0 && (
        <div className="media-container">
          <MediaRenderer media={post.media[0]} />
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Timestamp */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Clock className="w-3.5 h-3.5" />
          <time dateTime={new Date(Number(post.timestamp) / 1_000_000).toISOString()}>
            {formattedDate}
          </time>
        </div>

        {/* Text content */}
        {post.content && (
          <p className="text-foreground whitespace-pre-wrap leading-relaxed">
            {post.content}
          </p>
        )}
      </div>
    </article>
  );
}

