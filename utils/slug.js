export const slug = (title) => {
  return title
    .toLowerCase()
    .trim()
    // remove special characters except letters, numbers, and spaces
    .replace(/[^a-z0-9\s-]/g, "")
    // replace multiple spaces or hyphens with single hyphen
    .replace(/[\s-]+/g, "-")
}