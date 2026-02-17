import { useState } from 'react';
import { useCreatePost } from '../hooks/useCreatePost';
import { useMediaUpload } from '../hooks/useMediaUpload';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Image, Video, Send, X, Loader2, AlertCircle } from 'lucide-react';
import { MAX_UPLOAD_SIZE_MB, ALLOWED_IMAGE_TYPES, ALLOWED_VIDEO_TYPES } from '../lib/uploadConstants';
import { ExternalBlob } from '../backend';

export default function OwnerPostComposer() {
  const [content, setContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { uploadMedia, uploadProgress, isUploading, uploadError, resetUpload } = useMediaUpload();
  const { createPost, isCreating, createError } = useCreatePost();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_UPLOAD_SIZE_MB) {
      alert(`File size exceeds ${MAX_UPLOAD_SIZE_MB}MB limit. Please choose a smaller file.`);
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    resetUpload();
  };

  const handleRemoveFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    resetUpload();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim() && !selectedFile) {
      alert('Please add some content or media to your post.');
      return;
    }

    try {
      let mediaBlob: ExternalBlob | null = null;

      if (selectedFile) {
        mediaBlob = await uploadMedia(selectedFile);
      }

      await createPost(content, mediaBlob ? [mediaBlob] : []);

      // Reset form
      setContent('');
      handleRemoveFile();
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const isSubmitting = isUploading || isCreating;
  const error = uploadError || createError;

  return (
    <div className="feed-container">
      <div className="bg-card rounded-2xl shadow-sm border border-border p-6">
        <h2 className="text-2xl font-bold mb-6">Create a Post</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Text Content */}
          <div className="space-y-2">
            <Label htmlFor="content">What's on your mind?</Label>
            <Textarea
              id="content"
              placeholder="Share your thoughts..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="resize-none rounded-xl"
            />
          </div>

          {/* Media Preview */}
          {previewUrl && selectedFile && (
            <div className="relative rounded-xl overflow-hidden border border-border">
              {selectedFile.type.startsWith('image/') ? (
                <img src={previewUrl} alt="Preview" className="w-full h-auto" />
              ) : (
                <video src={previewUrl} controls className="w-full h-auto">
                  Your browser does not support the video tag.
                </video>
              )}
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 rounded-full"
                onClick={handleRemoveFile}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uploading media...</span>
                <span className="font-medium text-primary">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          {/* Error Display */}
          {error && (
            <Alert variant="destructive" className="rounded-xl">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {error instanceof Error ? error.message : 'An error occurred. Please try again.'}
              </AlertDescription>
            </Alert>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-2">
              <Label htmlFor="image-upload" className="cursor-pointer">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  asChild
                >
                  <span>
                    <Image className="w-4 h-4 mr-2" />
                    Image
                  </span>
                </Button>
                <input
                  id="image-upload"
                  type="file"
                  accept={ALLOWED_IMAGE_TYPES.join(',')}
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={isSubmitting}
                />
              </Label>

              <Label htmlFor="video-upload" className="cursor-pointer">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  asChild
                >
                  <span>
                    <Video className="w-4 h-4 mr-2" />
                    Video
                  </span>
                </Button>
                <input
                  id="video-upload"
                  type="file"
                  accept={ALLOWED_VIDEO_TYPES.join(',')}
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={isSubmitting}
                />
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || (!content.trim() && !selectedFile)}
              className="rounded-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {isUploading ? 'Uploading...' : 'Posting...'}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Post
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Maximum file size: {MAX_UPLOAD_SIZE_MB}MB
          </p>
        </form>
      </div>
    </div>
  );
}

