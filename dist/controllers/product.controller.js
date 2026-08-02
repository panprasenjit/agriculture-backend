"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProduct = createProduct;
exports.getProducts = getProducts;
exports.getProductById = getProductById;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;
const productService = __importStar(require("../services/product.service"));
const storage_service_1 = require("../storage/storage.service");
const product_validator_1 = require("../validators/product.validator");
const slug_1 = require("../utils/slug");
async function createProduct(req, res) {
    try {
        const parsed = product_validator_1.productSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                errors: parsed.error.flatten(),
            });
        }
        const data = parsed.data;
        let image = null;
        let imagePath = null;
        if (req.file) {
            const uploaded = await (0, storage_service_1.uploadFile)("products", req.file, "images");
            image = uploaded.publicUrl;
            imagePath = uploaded.path;
        }
        const product = await productService.createProduct({
            ...data,
            slug: (0, slug_1.generateSlug)(data.name),
            image,
            imagePath,
            whatsapp: data.whatsapp,
        });
        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to create product",
        });
    }
}
async function getProducts(req, res) {
    try {
        const products = await productService.getProducts();
        return res.json({
            success: true,
            products,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch products",
        });
    }
}
async function getProductById(req, res) {
    try {
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product id",
            });
        }
        const product = await productService.getProductById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        return res.json({
            success: true,
            product,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch product",
        });
    }
}
async function updateProduct(req, res) {
    try {
        const parsed = product_validator_1.updateProductSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                errors: parsed.error.flatten(),
            });
        }
        const data = parsed.data;
        let updateData = { ...data };
        if (data.name) {
            updateData.slug = (0, slug_1.generateSlug)(data.name);
        }
        if (req.file) {
            const uploaded = await (0, storage_service_1.uploadFile)("products", req.file, "images");
            updateData.image = uploaded.publicUrl;
            updateData.imagePath = uploaded.path;
        }
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product id",
            });
        }
        const product = await productService.updateProduct(id, updateData);
        return res.json({
            success: true,
            message: "Product updated successfully",
            product,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to update product",
        });
    }
}
async function deleteProduct(req, res) {
    try {
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product id",
            });
        }
        await productService.deleteProduct(id);
        return res.json({
            success: true,
            message: "Product deleted successfully",
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message,
            error,
        });
    }
}
//# sourceMappingURL=product.controller.js.map