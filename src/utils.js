// Simple absolute path - works with Express static serving
export const getImageUrl = (path) => {
  // Ensure no leading slash in path
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // Return absolute path that Express will serve from dist/assets
  return `${import.meta.env.BASE_URL}assets/${cleanPath}`;
};