export function getImageUrl(path) {
  if (!path) return "";
  const baseURL = "http://localhost:3000";
  return `${baseURL}/${path.replace(/\\/g, "/")}`;
}