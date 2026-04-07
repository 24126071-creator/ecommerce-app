"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const ProductSchema = z.object({
  name: z.string().min(3),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0),
  categoryId: z.string().cuid(),
})

export async function createProduct(formData: FormData) {
  const result = ProductSchema.safeParse(Object.fromEntries(formData))

  if (!result.success) {
    throw new Error("Dữ liệu không hợp lệ")
  }

  const { name, price, stock, categoryId } = result.data

  await prisma.product.create({
    data: {
      name,
      price,
      stock,
      categoryId,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      images: [],
      description: "",
      featured: false,
    },
  })

  revalidatePath("/products")
  revalidatePath("/admin/products")

  redirect("/admin/products")
}