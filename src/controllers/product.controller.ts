import { Request, Response } from "express";

import * as productService from "../services/product.service";

import { uploadFile } from "../storage/storage.service";

import {
  productSchema,
  updateProductSchema,
} from "../validators/product.validator";

import { generateSlug } from "../utils/slug";

export async function createProduct(req: Request, res: Response) {
  try {
    const parsed = productSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.flatten(),
      });
    }

    const data = parsed.data;

    let image: string | null = null;
    let imagePath: string | null = null;

    if (req.file) {
      const uploaded = await uploadFile(
        "products",
        req.file,
        "images"
      );

      image = uploaded.publicUrl;
      imagePath = uploaded.path;
    }

   const product = await productService.createProduct({
  ...data,
  slug: generateSlug(data.name),
  image,
  imagePath,
  whatsapp: data.whatsapp,
});

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
}

export async function getProducts(req: Request, res: Response) {
  try {
    const products = await productService.getProducts();

    return res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
}

export async function getProductById(req: Request, res: Response) {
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
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
    });
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const parsed = updateProductSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.flatten(),
      });
    }

    const data = parsed.data;

    let updateData: any = { ...data };

    if (data.name) {
      updateData.slug = generateSlug(data.name);
    }

    if (req.file) {
      const uploaded = await uploadFile(
        "products",
        req.file,
        "images"
      );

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

const product = await productService.updateProduct(
  id,
  updateData
);

    return res.json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
}

export async function deleteProduct(req: Request, res: Response) {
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
  } catch (error: any) {
  console.error(error);

  return res.status(500).json({
    success: false,
    message: error.message,
    error,
  });
}
}

