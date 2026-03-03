import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")
    const category = searchParams.get("category")
    const page = searchParams.get("page") || "1"
    const limit = searchParams.get("limit") || "10"

    // Mock data
    const products = [
      {
        id: "1",
        name: "Coca Cola 2L",
        sku: "CC-2L",
        price: 15,
        costPrice: 10,
        category: "Drinks",
        stock: 120,
        description: "Refreshing cola drink",
      },
      {
        id: "2",
        name: "Bread Loaf",
        sku: "BR-LF",
        price: 10,
        costPrice: 5,
        category: "Food",
        stock: 45,
        description: "Fresh bread loaf",
      },
      {
        id: "3",
        name: "Milk 1L",
        sku: "MK-1L",
        price: 7,
        costPrice: 4,
        category: "Dairy",
        stock: 30,
        description: "Fresh milk",
      },
    ]

    let filtered = products

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category && category !== "All") {
      filtered = filtered.filter((p) => p.category === category)
    }

    const pageNum = parseInt(page)
    const limitNum = parseInt(limit)
    const start = (pageNum - 1) * limitNum
    const paginatedProducts = filtered.slice(start, start + limitNum)

    return NextResponse.json({
      data: paginatedProducts,
      total: filtered.length,
      page: pageNum,
      limit: limitNum,
    })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    // Validate required fields
    const { name, sku, price, costPrice, category, stock } = body

    if (!name || !sku || !price || !costPrice || !category) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Create product (mock)
    const product = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      sku,
      price,
      costPrice,
      category,
      stock: stock || 0,
      createdAt: new Date(),
    }

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    )
  }
}
