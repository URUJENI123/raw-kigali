// RAW KIGALI - Cloudinary Integration
// Image upload and CDN URL generation for product images

import { v2 as cloudinary } from 'cloudinary';

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '';
const apiKey = process.env.CLOUDINARY_API_KEY || '';
const apiSecret = process.env.CLOUDINARY_API_SECRET || '';

if (cloudName && apiKey && apiSecret) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
}

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  url: string;
  width: number;
  height: number;
  format: string;
}

// Generate optimized Cloudinary URL with auto WebP conversion
export function getCloudinaryUrl(
  publicId: string,
  options?: {
    width?: number;
    height?: number;
    quality?: 'auto' | number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
  }
): string {
  const {
    width = 800,
    height = 800,
    quality = 'auto',
    format = 'auto',
  } = options || {};

  return `https://res.cloudinary.com/${cloudName}/image/fetch/w_${width},h_${height},q_${quality},f_${format}/${publicId}`;
}

// Upload image to Cloudinary from URL
export async function uploadImageFromUrl(
  imageUrl: string,
  folder: string = 'raw-kigali'
): Promise<CloudinaryUploadResult | null> {
  try {
    if (!apiKey || !apiSecret) {
      console.warn('[Cloudinary] Missing API credentials');
      return null;
    }

    const result = await cloudinary.uploader.upload(imageUrl, {
      folder,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
    });

    return {
      public_id: result.public_id,
      secure_url: result.secure_url,
      url: result.url,
      width: result.width,
      height: result.height,
      format: result.format,
    };
  } catch (error) {
    console.error('[Cloudinary] Upload failed:', error);
    return null;
  }
}

// Upload image from file (client-side)
export async function uploadImageFromFile(
  file: File,
  folder: string = 'raw-kigali'
): Promise<CloudinaryUploadResult | null> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'raw_kigali_preset'); // Must be configured in Cloudinary dashboard
    formData.append('folder', folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const result = await response.json();

    return {
      public_id: result.public_id,
      secure_url: result.secure_url,
      url: result.url,
      width: result.width,
      height: result.height,
      format: result.format,
    };
  } catch (error) {
    console.error('[Cloudinary] File upload failed:', error);
    return null;
  }
}

// Generate transformation URL for product gallery
export function getProductImageUrl(
  publicId: string,
  size: 'thumbnail' | 'medium' | 'large' = 'large'
): string {
  const sizes = {
    thumbnail: { width: 200, height: 200 },
    medium: { width: 500, height: 500 },
    large: { width: 1000, height: 1000 },
  };

  const { width, height } = sizes[size];

  return `https://res.cloudinary.com/${cloudName}/image/fetch/w_${width},h_${height},c_fill,q_auto,f_webp/${publicId}`;
}
