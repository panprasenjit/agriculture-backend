"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSlug = generateSlug;
/**
 * Generate an SEO-friendly slug from a string.
 *
 * Example:
 * "Fresh Organic Rice 25KG"
 * -> "fresh-organic-rice-25kg"
 */
function generateSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-") // Replace spaces with -
        .replace(/[^\w-]+/g, "") // Remove special characters
        .replace(/--+/g, "-"); // Remove duplicate hyphens
}
//# sourceMappingURL=slug.js.map