import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { generateOrderNumber } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")
    const page = searchParams.get("page") || "1"

    // Mock data
    const orders = [
      {
        id: "1",
        orderNumber: "ORD-001",
        customerId: null,
        cashierId: "user1",
        items: [
          { productId: "1", productName: "Coca Cola", quantity: 2, unitPrice: 15, subtotal: 30 }
        ],
        subtotal: 30,
        taxAmount: 1.5,
        discountAmount: 0,
        total: 31.5,
        paymentMethod: "CASH",
        paymentStatus: "paid",
        status: "COMPLETED",
        createdAt: new Date(),
      },
    ]

    return NextResponse.json({
      data: orders,
      total: orders.length,
      page: parseInt(page),
    })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const order = {
      id: Math.random().toString(36).substr(2, 9),
      orderNumber: generateOrderNumber(),
      ...body,
      cashierId: session.user.id,
      status: "COMPLETED",
      paymentStatus: "paid",
      createdAt: new Date(),
    }

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    )
  }
}
