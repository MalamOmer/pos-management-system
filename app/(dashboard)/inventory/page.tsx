"use client"

import { useState } from "react"
import { ArrowUp, ArrowDown, Plus, AlertTriangle } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface StockMovement {
  id: string
  productName: string
  type: "IN" | "OUT" | "ADJUSTMENT"
  quantity: number
  previousStock: number
  newStock: number
  reason: string
  date: string
}

const MOCK_MOVEMENTS: StockMovement[] = [
  {
    id: "1",
    productName: "Coca Cola 2L",
    type: "IN",
    quantity: 50,
    previousStock: 70,
    newStock: 120,
    reason: "Purchase Order #PO-001",
    date: "2024-03-02",
  },
  {
    id: "2",
    productName: "Bread Loaf",
    type: "OUT",
    quantity: 15,
    previousStock: 23,
    newStock: 8,
    reason: "Sales",
    date: "2024-03-02",
  },
  {
    id: "3",
    productName: "Milk 1L",
    type: "ADJUSTMENT",
    quantity: 5,
    previousStock: 5,
    newStock: 0,
    reason: "Expiration",
    date: "2024-03-01",
  },
  {
    id: "4",
    productName: "Eggs Dozen",
    type: "IN",
    quantity: 20,
    previousStock: 30,
    newStock: 50,
    reason: "Restock",
    date: "2024-03-01",
  },
  {
    id: "5",
    productName: "Chocolate Bar",
    type: "OUT",
    quantity: 25,
    previousStock: 225,
    newStock: 200,
    reason: "Sales",
    date: "2024-02-28",
  },
]

export default function InventoryPage() {
  const [typeFilter, setTypeFilter] = useState("All")

  const types = ["All", "IN", "OUT", "ADJUSTMENT"]

  const filteredMovements = typeFilter === "All" 
    ? MOCK_MOVEMENTS 
    : MOCK_MOVEMENTS.filter((m) => m.type === typeFilter)

  const stats = {
    totalValue: 5420.5,
    lowStock: 3,
    outOfStock: 2,
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm">Total Inventory Value</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">
            ${stats.totalValue.toFixed(2)}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
          <p className="text-gray-600 text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Low Stock Items
          </p>
          <h3 className="text-3xl font-bold text-yellow-600 mt-2">
            {stats.lowStock}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
          <p className="text-gray-600 text-sm">Out of Stock</p>
          <h3 className="text-3xl font-bold text-red-600 mt-2">
            {stats.outOfStock}
          </h3>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-gray-900">Stock Movements</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-smooth">
          <Plus className="w-5 h-5" />
          Adjust Stock
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        >
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Type</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Previous Stock</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">New Stock</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Reason</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMovements.map((movement) => (
                <tr key={movement.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {movement.productName}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      movement.type === "IN"
                        ? "bg-green-100 text-green-700"
                        : movement.type === "OUT"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                    }`}>
                      {movement.type === "IN" ? (
                        <ArrowUp className="w-3 h-3" />
                      ) : movement.type === "OUT" ? (
                        <ArrowDown className="w-3 h-3" />
                      ) : (
                        <Plus className="w-3 h-3" />
                      )}
                      {movement.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {movement.quantity}
                  </td>
                  <td className="py-3 px-4 text-center text-gray-600">
                    {movement.previousStock}
                  </td>
                  <td className="py-3 px-4 text-center font-semibold text-gray-900">
                    {movement.newStock}
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{movement.reason}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {formatDate(movement.date)}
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
