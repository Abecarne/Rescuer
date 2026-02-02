'use client';

import { useState } from 'react';
import { uploadMultipleImages } from '@rescuer/api';
import { supabase } from '@/lib/supabase';

export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (files: File[]): Promise<string[]> => {
    setIsUploading(true);
    setError(null);

    try {
      const urls = await uploadMultipleImages(supabase, files);
      return urls;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors du téléchargement';
      setError(message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return { upload, isUploading, error };
}
