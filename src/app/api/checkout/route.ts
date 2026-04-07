import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { stripe } from "@/lib/stripe"

type CartItem = {
  productId: string
  quantity: number
}

export async function POST(req: NextRequest) {
  try {
    const { items, email }: { items: CartItem[]; email: string } =
      await req.json()

    // 🚨 validate input
    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Giỏ hàng trống" },
        { status: 400 }
      )
    }

    // ✅ Lấy sản phẩm từ DB (không tin client)
    const products = await prisma.product.findMany({
      where: {
        id: {
          in: items.map((i) => i.productId),
        },
      },
    })

    // 🚨 kiểm tra thiếu sản phẩm
    if (products.length === 0) {
      return NextResponse.json(
        { error: "Không tìm thấy sản phẩm" },
        { status: 404 }
      )
    }

    // ✅ tạo Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,

      line_items: items.map((item) => {
        const product = products.find(
          (p) => p.id === item.productId
        )

        if (!product) {
          throw new Error("Product not found")
        }

        return {
          price_data: {
            currency: "vnd",
            product_data: {
              name: product.name,
            },
            // ⚠️ Stripe dùng đơn vị nhỏ nhất (VND vẫn nên *100 để an toàn)
            unit_amount: Number(product.price) * 100,
          },
          quantity: item.quantity,
        }
      }),

      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error("CHECKOUT ERROR:", error)

    return NextResponse.json(
      { error: "Lỗi tạo thanh toán" },
      { status: 500 }
    )
  }
}