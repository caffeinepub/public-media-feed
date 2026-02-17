import { ExternalBlob } from '../backend';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface MediaRendererProps {
  media: ExternalBlob;
}

export default function MediaRenderer({ media }: MediaRendererProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const directUrl = media.getDirectURL();

  // Detect media type from URL or try to infer
  const handleMediaLoad = () => {
    setIsLoading(false);
  };

  const handleMediaError = (e: React.SyntheticEvent<HTMLImageElement | HTMLVideoElement>) => {
    setIsLoading(false);
    // If image fails, try video
    if (mediaType === 'image') {
      setMediaType('video');
    }
  };

  return (
    <div className="relative w-full bg-muted/30">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      )}

      {mediaType === 'image' ? (
        <img
          src={directUrl}
          alt="Post media"
          className="w-full h-auto object-cover"
          onLoad={handleMediaLoad}
          onError={handleMediaError}
        />
      ) : (
        <video
          src={directUrl}
          controls
          className="w-full h-auto"
          onLoadedData={handleMediaLoad}
          onError={handleMediaError}
          preload="metadata"
        >
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}

