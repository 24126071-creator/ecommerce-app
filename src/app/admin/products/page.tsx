import { createProduct } from "@/actions/products"
import { prisma } from "@/lib/prisma"

export default async function AdminProductsPage() {
  const categories = await prisma.category.findMany()

  return (
    <div className="p-10">
      <h1>Admin</h1>

      <form action={createProduct}>
        <input name="name" />
        <input name="price" />
        <input name="stock" />

        <select name="categoryId">
          {categories.map((c: any) => (   // ✅ FIX any
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <button type="submit">Create</button>
      </form>
    </div>
  )
}