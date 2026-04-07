import { prisma } from "@/lib/prisma"
import { broadcast } from "@/lib/sse"

export async function POST(req: Request) {
  const body = await req.json()

  await prisma.order.create({
    data: {
      orderNumber: "ORD-" + Date.now(),
      amount: 100000,
    },
  })

  broadcast({ type: "NEW_ORDER" })

  return Response.json({ ok: true })
}