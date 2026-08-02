"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductSchema = exports.productSchema = void 0;
const zod_1 = require("zod");
exports.productSchema = zod_1.z.object({
    name: zod_1.z
        .string()
        .min(2, "Product name must be at least 2 characters"),
    description: zod_1.z
        .string()
        .min(5, "Description must be at least 5 characters"),
    category: zod_1.z
        .string()
        .min(2, "Category is required"),
    price: zod_1.z.coerce
        .number()
        .nonnegative("Price cannot be negative")
        .optional(),
    unit: zod_1.z
        .string()
        .optional(),
    whatsapp: zod_1.z
        .string()
        .optional(),
    featured: zod_1.z.coerce
        .boolean()
        .optional(),
    active: zod_1.z.coerce
        .boolean()
        .optional(),
});
exports.updateProductSchema = exports.productSchema.partial();
//# sourceMappingURL=product.validator.js.map