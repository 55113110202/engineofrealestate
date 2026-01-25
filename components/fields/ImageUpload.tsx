'use client';

import { useState, useRef } from 'react';
import { compressImage, uploadToCloudinary, UploadedImage } from '@/lib/cloudinary';

interface ImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
}

export default function ImageUpload({
  value,
  onChange,
  accept = 'image/*',
  multiple = true,
  maxFiles = 17,
}: ImageUploadProps) {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remainingSlots = maxFiles - value.length;
    const filesToProcess = files.slice(0, remainingSlots);

    setUploading(true);

    // Create preview images for all files
    const newImages: UploadedImage[] = filesToProcess.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      uploading: true,
    }));

    setImages((prev) => [...prev, ...newImages]);

    // Upload all files simultaneously
    const uploadPromises = filesToProcess.map(async (file, index) => {
      const preview = newImages[index].preview;
      try {
        const compressedFile = await compressImage(file);
        const url = await uploadToCloudinary(compressedFile);

        setImages((prev) =>
          prev.map((img) =>
            img.preview === preview ? { ...img, url, uploading: false } : img
          )
        );

        return url;
      } catch (err) {
        setImages((prev) =>
          prev.map((img) =>
            img.preview === preview
              ? { ...img, uploading: false, error: 'Upload failed' }
              : img
          )
        );
        return null;
      }
    });

    // Wait for all uploads to complete
    const uploadedUrls = await Promise.all(uploadPromises);
    const successfulUrls = uploadedUrls.filter((url): url is string => url !== null);
    
    onChange([...value, ...successfulUrls]);

    setUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index: number) => {
    const newUrls = value.filter((_, i) => i !== index);
    onChange(newUrls);

    // Also remove from preview images
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Image Gallery */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {value.map((url, index) => (
            <div key={index} className="relative group">
              <img
                src={url}
                alt={`Property ${index + 1}`}
                className="w-full h-24 object-cover border-2 border-[#E5E5E5]"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-red-400 hover:bg-red-500 text-white p-1 opacity-0 group-hover:opacity-100 transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      {value.length < maxFiles && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleUploadClick}
            disabled={uploading}
            className="w-full px-4 py-8 border-2 border-dashed border-[#E5E5E5] hover:border-[#D89E28] hover:bg-[#D89E28]/5 transition disabled:opacity-50 disabled:cursor-not-allowed bg-white"
          >
            <div className="flex flex-col items-center space-y-2">
              <svg
                className="w-10 h-10 text-[#999999]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="text-sm text-[#2d2d2d] font-light uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
                {uploading ? 'Uploading...' : 'Click to select multiple photos'}
              </span>
              <span className="text-xs text-[#666666] font-light">
                {value.length}/17 photos • Max 15 recommended • Select multiple files at once
              </span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
