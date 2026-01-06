// Image cache to store fetched pages
const imageCache = new Map();

/**
 * Get cached data for a page
 * @param {number} page - Page number
 * @returns {array|null} - Cached data or null
 */
export const getCachedPageData = (page) => {
  return imageCache.get(page) || null;
};

/**
 * Set cached data for a page
 * @param {number} page - Page number
 * @param {array} data - Image data
 */
export const setCachedPageData = (page, data) => {
  imageCache.set(page, data);
  
  // Clear old cache if too many pages stored (keep last 5)
  if (imageCache.size > 5) {
    const oldestKey = imageCache.keys().next().value;
    imageCache.delete(oldestKey);
  }
};

/**
 * Clear all cache
 */
export const clearImageCache = () => {
  imageCache.clear();
};

/**
 * Preload image for smooth transitions
 * @param {string} src - Image source URL
 */
export const preloadImage = (src) => {
  const img = new Image();
  img.src = src;
};

/**
 * Batch preload multiple images
 * @param {array} items - Array of image items
 */
export const preloadBatch = (items) => {
  items.forEach((item) => {
    if (item.download_url) {
      const optimizedUrl = `${item.download_url}?w=400&h=400&fit=crop&q=80`;
      preloadImage(optimizedUrl);
    }
  });
};
