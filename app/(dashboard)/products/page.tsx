"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2, AlertCircle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  costPrice: number
  stock: number
  status: "In Stock" | "Low Stock" | "Out of Stock"
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Coca Cola 2L",
    sku: "CC-2L",
    category: "Drinks",
    price: 15,
    costPrice: 10,
    stock: 120,
    status: "In Stock",
  },
  {
    id: "2",
    name: "Bread Loaf",
    sku: "BR-LF",
    category: "Food",
    price: 10,
    costPrice: 5,
    stock: 8,
    status: "Low Stock",
  },
  {
    id: "3",
    name: "Milk 1L",
    sku: "MK-1L",
    category: "Dairy",
    price: 7,
    costPrice: 4,
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: "4",
    name: "Eggs Dozen",
    sku: "EG-DZ",
    category: "Dairy",
    price: 20,
    costPrice: 12,
    stock: 50,
    status: "In Stock",
  },
  {
    id: "5",
    name: "Chocolate Bar",
    sku: "CH-BR",
    category: "Food",
    price: 6,
    costPrice: 2.5,
    stock: 200,
    status: "In Stock",
  },
]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Drinks", "Food", "Dairy", "Groceries"]

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const stats = {
    total: MOCK_PRODUCTS.length,
    lowStock: MOCK_PRODUCTS.filter((p) => p.status === "Low Stock").length,
    outOfStock: MOCK_PRODUCTS.filter((p) => p.status === "Out of Stock").length,
    categories: categories.length - 1,
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Total Products</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm flex items-center gap-2">
            <span className="text-yellow-600">●</span>
            Low Stock
          </p>
          <h3 className="text-2xl font-bold text-yellow-600 mt-1">{stats.lowStock}</h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm flex items-center gap-2">
            <span className="text-red-600">●</span>
            Out of Stock
          </p>
          <h3 className="text-2xl font-bold text-red-600 mt-1">{stats.outOfStock}</h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Categories</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.categories}</h3>
        </div>
      </div>

      {/* Actions and Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-bold text-gray-900">Products</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-smooth">
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">SKU</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Price</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Cost</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Stock</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-xs text-gray-600">IMG</span>
                      </div>
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{product.sku}</td>
                  <td className="py-3 px-4 text-gray-600">{product.category}</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-600">
                    {formatCurrency(product.costPrice)}
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-gray-900">
                    {product.stock}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium gap-1 ${
                      product.status === "In Stock"
                        ? "bg-green-100 text-green-700"
                        : product.status === "Low Stock"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}>
                      <span className="w-2 h-2 rounded-full bg-current"></span>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-smooth">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded transition-smooth">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
