/**
 * Generates an ordered list of image URLs matching `{basePath}/{prefix}{1..count}.{ext}`.
 */
export const createImageSeries = (basePath, prefix, count, ext = 'webp') =>
  Array.from({ length: count }, (_, i) => `${basePath}/${prefix}${i + 1}.${ext}`);
