import prisma from "../config/prisma";

export interface ProductData {
  name: string;
  slug: string;
  description: string;
  category: string;

  price?: number;
  unit?: string;

  image?: string | null;
  imagePath?: string | null;

  whatsapp?: string;

  featured?: boolean;
  active?: boolean;
}

/* =========================
   CREATE PRODUCT
========================= */

export async function createProduct(data: ProductData) {
  return prisma.product.create({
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

export async function getProducts() {
  return prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

/* =========================
   GET PRODUCT BY ID
========================= */

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: {
      id,
    },
  });
}

/* =========================
   UPDATE PRODUCT
========================= */

export async function updateProduct(
  id: string,
  data: Partial<ProductData>
) {
  return prisma.product.update({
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

export async function deleteProduct(id: string) {
  return prisma.product.delete({
    where: {
      id,
    },
  });
}