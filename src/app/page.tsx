import Link from "next/link"
import { prisma } from "@/lib/prisma"

export default async function Home() {
  const products = await prisma.product.findMany()

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-4">
        Trang chủ 🏠
      </h1>

      <p className="mb-6">
        Chào mừng đến với shop của bạn
      </p>

      {/* Nút sang trang products */}
      <Link
        href="/products"
        className="bg-black text-white px-4 py-2 rounded"
      >
        Xem sản phẩm
      </Link>

      {/* Hiển thị sản phẩm */}
      <div className="grid grid-cols-3 gap-6 mt-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded shadow"
          >
            <h2 className="text-lg font-semibold">
              {product.name}
            </h2>

            <p className="text-gray-500">
              {product.description}
            </p>

            <p className="font-bold mt-2">
              {Number(product.price).toLocaleString()}₫
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}