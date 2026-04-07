import { prisma } from "@/lib/prisma"

export default async function ProductsPage() {
  const products = await prisma.product.findMany()

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">
        Danh sách sản phẩm
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded"
          >
            <h2 className="font-semibold">
              {product.name}
            </h2>

            <p>{product.description}</p>

            <p className="font-bold">
              {Number(product.price).toLocaleString()}₫
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}