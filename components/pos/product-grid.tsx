"use client"

import { useState } from "react"
import { Search, ShoppingCart } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  image?: string
}

interface ProductGridProps {
  onAddToCart: (product: Product, quantity: number) => void
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Coca Cola 2L",
    price: 15,
    category: "Drinks",
    stock: 120,
  },
  {
    id: "2",
    name: "Bread Loaf",
    price: 10,
    category: "Food",
    stock: 45,
  },
  {
    id: "3",
    name: "Milk 1L",
    price: 7,
    category: "Dairy",
    stock: 30,
  },
  {
    id: "4",
    name: "Eggs Dozen",
    price: 20,
    category: "Dairy",
    stock: 50,
  },
  {
    id: "5",
    name: "Chocolate Bar",
    price: 6,
    category: "Food",
    stock: 200,
  },
  {
    id: "6",
    name: "Orange Juice 1L",
    price: 12,
    category: "Drinks",
    stock: 80,
  },
  {
    id: "7",
    name: "Rice 5kg",
    price: 25,
    category: "Groceries",
    stock: 40,
  },
  {
    id: "8",
    name: "Sugar 1kg",
    price: 8,
    category: "Groceries",
    stock: 60,
  },
  {
    id: "9",
    name: "Pasta 500g",
    price: 5,
    category: "Groceries",
    stock: 150,
  },
  {
    id: "10",
    name: "Yogurt 500g",
    price: 4,
    category: "Dairy",
    stock: 70,
  },
  {
    id: "11",
    name: "Butter 200g",
    price: 9,
    category: "Dairy",
    stock: 35,
  },
  {
    id: "12",
    name: "Cheese 200g",
    price: 12,
    category: "Dairy",
    stock: 25,
  },
]

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = [
    "All",
    ...new Set(MOCK_PRODUCTS.map((p) => p.category)),
  ]

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex-1 flex flex-col">
      {/* Category Tabs */}
      <div className="p-4 border-b border-gray-200 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth whitespace-nowrap ${
                selectedCategory === category
                  ? "bg-orange-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-smooth"
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onAddToCart(product, 1)}
              disabled={product.stock === 0}
              className="bg-white p-3 rounded-lg border border-gray-200 hover:border-orange-500 hover:shadow-lg transition-smooth disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <div className="bg-gray-200 rounded h-24 mb-3 flex items-center justify-center group-hover:bg-orange-100">
                <ShoppingCart className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold text-sm text-gray-900 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-orange-600 font-bold text-lg mt-2">
                {formatCurrency(product.price)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
