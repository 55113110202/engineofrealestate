import imageCompression from 'browser-image-compression';

export interface UploadedImage {
  file: File;
  preview: string;
  url?: string;
  uploading: boolean;
  error?: string;
}

export async function compressImage(file: File): Promise<File> {
  const options = {
    maxSizeMB: 0.5,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: 'image/webp' as const,
    initialQuality: 0.8,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return new File([compressedFile], file.name.replace(/\.[^/.]+$/, '.webp'), {
      type: 'image/webp',
    });
  } catch (error) {
    console.error('Compression error:', error);
    return file;
  }
}

export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/upload-image', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Upload error:', errorData);
    throw new Error(errorData.error || 'Upload failed');
  }

  const data = await response.json();
  return data.url;
}

export async function uploadImages(files: File[]): Promise<string[]> {
  const uploadedUrls: string[] = [];

  for (const file of files) {
    try {
      const compressedFile = await compressImage(file);
      const url = await uploadToCloudinary(compressedFile);
      uploadedUrls.push(url);
    } catch (error) {
      console.error('Image upload error:', error);
      throw error;
    }
  }

  return uploadedUrls;
}
