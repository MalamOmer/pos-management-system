import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const order = {
      id: params.id,
      orderNumber: "ORD-001",
      customerId: null,
      cashierId: "user1",
      items: [
        {
          id: "item1",
          productId: "1",
          productName: "Coca Cola 2L",
          quantity: 2,
          unitPrice: 15,
          costPrice: 10,
          taxRate: 5,
          subtotal: 30,
        },
      ],
      subtotal: 30,
      taxAmount: 1.5,
      discountAmount: 0,
      total: 31.5,
      paymentMethod: "CASH",
      paymentStatus: "paid",
      cashReceived: 40,
      changeAmount: 8.5,
      status: "COMPLETED",
      createdAt: new Date(),
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error("Error fetching order:", error)
    return NextResponse.json(
      { error: "Failed to fetch order" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const updatedOrder = {
      id: params.id,
      ...body,
      updatedAt: new Date(),
    }

    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error("Error updating order:", error)
    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 }
    )
  }
}
