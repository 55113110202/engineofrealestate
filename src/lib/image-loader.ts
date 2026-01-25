/**
 * Custom Cloudinary Image Loader for Next.js
 *
 * This loader bypasses Vercel's image optimization and uses Cloudinary's
 * built-in transformation API instead, saving your Vercel image quota.
 *
 * Cloudinary free tier: 25GB bandwidth/month (~100k+ property views)
 * Vercel free tier: 1,000 image optimizations/month
 */

export default function cloudinaryLoader({ src, width, quality }: {
  src: string;
  width: number;
  quality?: number;
}) {
  // Strip any query parameters that Next.js might have added
  const cleanSrc = src.split('?')[0];

  // Handle local images (starting with /) - return as-is
  if (cleanSrc.startsWith('/')) {
    return cleanSrc;
  }

  // Handle Cloudinary URLs - use Cloudinary's transformation API
  if (cleanSrc.includes('res.cloudinary.com')) {
    try {
      // Extract the Cloudinary URL parts
      const url = new URL(cleanSrc);
      const pathParts = url.pathname.split('/');

      // Find the upload index
      const uploadIndex = pathParts.findIndex(part => part === 'upload');

      if (uploadIndex === -1) {
        return cleanSrc; // Not a standard Cloudinary upload URL
      }

      // Build transformation parameters
      const transformations = [
        `w_${width}`,
        `q_${quality || 75}`,
        'f_auto', // Automatic format selection (WebP, AVIF, etc.)
        'c_limit', // Don't upscale images
      ];

      // Insert transformations after 'upload'
      const newPathParts = [
        ...pathParts.slice(0, uploadIndex + 1),
        transformations.join(','),
        ...pathParts.slice(uploadIndex + 1),
      ];

      return `${url.protocol}//${url.hostname}${newPathParts.join('/')}`;
    } catch (error) {
      // If URL parsing fails, return as-is
      return cleanSrc;
    }
  }

  // For other remote images (Unsplash, etc.) - return as-is
  // These will be handled by unoptimized prop or Next.js default behavior
  return cleanSrc;
}

/**
 * Optimizes a Cloudinary URL for a specific width and quality.
 * Use this with regular <img> tags instead of Next.js Image component.
 * 
 * @param src - The original Cloudinary image URL
 * @param width - Desired width in pixels (default: 400)
 * @param quality - Quality 1-100 (default: 80)
 * @returns Optimized Cloudinary URL with transformations
 */
export function optimizeCloudinaryUrl(src: string, width: number = 400, quality: number = 80): string {
  if (!src) return '/placeholder.jpg';

  const cleanSrc = src.split('?')[0];

  // Handle local images
  if (cleanSrc.startsWith('/')) {
    return cleanSrc;
  }

  // Handle Cloudinary URLs
  if (cleanSrc.includes('res.cloudinary.com')) {
    try {
      const url = new URL(cleanSrc);
      const pathParts = url.pathname.split('/');
      const uploadIndex = pathParts.findIndex(part => part === 'upload');

      if (uploadIndex === -1) {
        return cleanSrc;
      }

      // Check if transformations already exist (next segment after upload contains underscore)
      const nextPart = pathParts[uploadIndex + 1];
      if (nextPart && nextPart.includes('_')) {
        // Transformations already exist, replace them
        pathParts[uploadIndex + 1] = `w_${width},q_${quality},f_auto,c_limit`;
        return `${url.protocol}//${url.hostname}${pathParts.join('/')}`;
      }

      // Insert transformations after 'upload'
      const newPathParts = [
        ...pathParts.slice(0, uploadIndex + 1),
        `w_${width},q_${quality},f_auto,c_limit`,
        ...pathParts.slice(uploadIndex + 1),
      ];

      return `${url.protocol}//${url.hostname}${newPathParts.join('/')}`;
    } catch {
      return cleanSrc;
    }
  }

  return cleanSrc;
}

