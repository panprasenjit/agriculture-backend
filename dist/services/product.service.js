"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProduct = createProduct;
exports.getProducts = getProducts;
exports.getProductById = getProductById;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;
const prisma_1 = __importDefault(require("../config/prisma"));
/* =========================
   CREATE PRODUCT
========================= */
async function createProduct(data) {
    return prisma_1.default.product.create({
        data: {
            name: data.name,
            slug: data.slug,
            description: data.description,
            category: data.category,
            price: data.price,
            unit: data.unit,
            image: data.image ?? null,
            imagePath: data.imagePath ?? null,
            whatsapp: data.whatsapp,
            featured: data.featured ?? false,
            active: data.active ?? true,
        },
    });
}
/* =========================
   GET ALL PRODUCTS
========================= */
async function getProducts() {
    return prisma_1.default.product.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
}
/* =========================
   GET PRODUCT BY ID
========================= */
async function getProductById(id) {
    return prisma_1.default.product.findUnique({
        where: {
            id,
        },
    });
}
/* =========================
   UPDATE PRODUCT
========================= */
async function updateProduct(id, data) {
    return prisma_1.default.product.update({
        where: {
            id,
        },
        data: {
            ...data,
        },
    });
}
/* =========================
   DELETE PRODUCT
========================= */
async function deleteProduct(id) {
    return prisma_1.default.product.delete({
        where: {
            id,
        },
    });
}
//# sourceMappingURL=product.service.js.map