
export const API_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export const API_BASE_URL = `${API_URL}/api`;

export function imageUrl(image) {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) return image;

  const filename = image.split(/[\\/]/).pop();

  return `${process.env.PUBLIC_URL || ""}/images/${filename}`;
}
