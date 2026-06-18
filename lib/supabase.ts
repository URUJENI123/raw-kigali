// RAW KIGALI - Supabase Client
// Initialize Supabase client for database and storage operations

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side client for admin operations
export function getSupabaseServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for server operations');
  }
  
  return createClient(supabaseUrl, serviceRoleKey);
}

// Helper to upload file to Supabase Storage
export async function uploadToSupabaseStorage(
  bucket: string,
  path: string,
  file: File | Blob
): Promise<{ path: string; url: string } | null> {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, { upsert: true });

    if (error) {
      console.error('[Supabase Storage] Upload error:', error);
      return null;
    }

    // Get public URL
    const { data: publicData } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path);

    return {
      path: data.path,
      url: publicData.publicUrl,
    };
  } catch (error) {
    console.error('[Supabase Storage] Upload failed:', error);
    return null;
  }
}

// Helper to delete file from Supabase Storage
export async function deleteFromSupabaseStorage(
  bucket: string,
  path: string
): Promise<boolean> {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);

    if (error) {
      console.error('[Supabase Storage] Delete error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Supabase Storage] Delete failed:', error);
    return false;
  }
}
