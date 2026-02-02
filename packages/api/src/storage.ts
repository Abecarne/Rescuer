import type { SupabaseClient } from '@supabase/supabase-js';

const BUCKET_NAME = 'report-images';

export async function uploadReportImage(
  client: SupabaseClient,
  file: File | Blob,
  fileName?: string
): Promise<string> {
  const name = fileName || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const filePath = `reports/${name}`;

  const { error } = await client.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) throw error;

  const {
    data: { publicUrl },
  } = client.storage.from(BUCKET_NAME).getPublicUrl(filePath);

  return publicUrl;
}

export async function uploadMultipleImages(
  client: SupabaseClient,
  files: (File | Blob)[]
): Promise<string[]> {
  const uploadPromises = files.map((file, index) => {
    const extension = file instanceof File ? file.name.split('.').pop() : 'jpg';
    const fileName = `${Date.now()}-${index}.${extension}`;
    return uploadReportImage(client, file, fileName);
  });

  return Promise.all(uploadPromises);
}

export async function deleteReportImage(
  client: SupabaseClient,
  imageUrl: string
): Promise<void> {
  const path = imageUrl.split(`${BUCKET_NAME}/`)[1];
  if (!path) return;

  const { error } = await client.storage.from(BUCKET_NAME).remove([path]);

  if (error) throw error;
}
