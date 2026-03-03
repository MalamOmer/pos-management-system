"use client"

import { useState } from "react"
import { Eye, Download, Filter } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

interface Order {
  id: string
  orderNumber: string
  date: string
  customer: string
  itemsCount: number
  total: number
  paymentMethod: string
  status: "COMPLETED" | "PENDING" | "REFUNDED"
}

const MOCK_ORDERS: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-001",
    date: "2024-03-02",
    customer: "John Doe",
    itemsCount: 5,
    total: 150.5,
    paymentMethod: "CASH",
    status: "COMPLETED",
  },
  {
    id: "2",
    orderNumber: "ORD-002",
    date: "2024-03-02",
    customer: "Jane Smith",
    itemsCount: 3,
    total: 280.0,
    paymentMethod: "CARD",
    status: "COMPLETED",
  },
  {
    id: "3",
    orderNumber: "ORD-003",
    date: "2024-03-01",
    customer: "Mike Johnson",
    itemsCount: 7,
    total: 95.75,
    paymentMethod: "MOBILE",
    status: "COMPLETED",
  },
  {
    id: "4",
    orderNumber: "ORD-004",
    date: "2024-03-01",
    customer: "Sarah Williams",
    itemsCount: 2,
    total: 450.0,
    paymentMethod: "CARD",
    status: "PENDING",
  },
  {
    id: "5",
    orderNumber: "ORD-005",
    date: "2024-02-28",
    customer: "Tom Brown",
    itemsCount: 4,
    total: 178.25,
    paymentMethod: "CASH",
    status: "REFUNDED",
  },
]

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const statuses = ["All", "COMPLETED", "PENDING", "REFUNDED"]

  const filteredOrders = MOCK_ORDERS.filter((order) => {
    const matchesStatus = statusFilter === "All" || order.status === statusFilter
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-600 text-sm mt-1">
            Total: {filteredOrders.length} orders
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth">
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Order # or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Date Range
            </label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Order #</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Items</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Payment</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold text-gray-900">
                    {order.orderNumber}
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {formatDate(order.date)}
                  </td>
                  <td className="py-3 px-4 text-gray-900">{order.customer}</td>
                  <td className="py-3 px-4 text-center text-gray-600">
                    {order.itemsCount}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === "COMPLETED"
                        ? "bg-green-100 text-green-700"
                        : order.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-smooth">
                      <Eye className="w-4 h-4" />
                    </button>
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
