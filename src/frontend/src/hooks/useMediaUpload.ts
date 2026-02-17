import { useState } from 'react';
import { ExternalBlob } from '../backend';

export function useMediaUpload() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<Error | null>(null);

  const uploadMedia = async (file: File): Promise<ExternalBlob> => {
    setIsUploading(true);
    setUploadError(null);
    setUploadProgress(0);

    try {
      // Read file as bytes
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      // Create ExternalBlob with progress tracking
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(Math.round(percentage));
      });

      setUploadProgress(100);
      return blob;
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Upload failed');
      setUploadError(err);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  const resetUpload = () => {
    setUploadProgress(0);
    setUploadError(null);
  };

  return {
    uploadMedia,
    uploadProgress,
    isUploading,
    uploadError,
    resetUpload,
  };
}

