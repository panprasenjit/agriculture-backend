/**
 * Generate an SEO-friendly slug from a string.
 *
 * Example:
 * "Fresh Organic Rice 25KG"
 * -> "fresh-organic-rice-25kg"
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")       // Replace spaces with -
    .replace(/[^\w-]+/g, "")    // Remove special characters
    .replace(/--+/g, "-");      // Remove duplicate hyphens
}