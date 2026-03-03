"use client"

import { useState } from "react"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"
import { Download, Calendar } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

const SALES_TREND = [
  { date: "Mar 1", sales: 1200 },
  { date: "Mar 2", sales: 1900 },
  { date: "Mar 3", sales: 1600 },
  { date: "Mar 4", sales: 2100 },
  { date: "Mar 5", sales: 2450 },
]

const PAYMENT_BREAKDOWN = [
  { name: "Cash", value: 4500, color: "#10b981" },
  { name: "Card", value: 3200, color: "#3b82f6" },
  { name: "Mobile", value: 1800, color: "#f59e0b" },
]

const TOP_PRODUCTS = [
  { name: "Coca Cola 2L", sold: 120, revenue: 1800 },
  { name: "Bread Loaf", sold: 95, revenue: 950 },
  { name: "Milk 1L", sold: 85, revenue: 595 },
  { name: "Eggs Dozen", sold: 72, revenue: 1440 },
  { name: "Chocolate Bar", sold: 150, revenue: 900 },
]

export default function ReportsPage() {
  const [reportType, setReportType] = useState("daily")
  const [startDate, setStartDate] = useState("2024-03-01")
  const [endDate, setEndDate] = useState("2024-03-02")

  const metrics = {
    totalRevenue: 11500,
    totalOrders: 85,
    averageOrderValue: 135.29,
    totalTax: 575,
    totalDiscount: 250,
    netProfit: 8500,
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth">
          <Download className="w-5 h-5" />
          Export PDF
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-smooth font-medium">
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Total Revenue</p>
          <h3 className="text-xl font-bold text-gray-900 mt-2">
            {formatCurrency(metrics.totalRevenue)}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Total Orders</p>
          <h3 className="text-xl font-bold text-gray-900 mt-2">{metrics.totalOrders}</h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Avg Order Value</p>
          <h3 className="text-xl font-bold text-gray-900 mt-2">
            {formatCurrency(metrics.averageOrderValue)}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Total Tax</p>
          <h3 className="text-xl font-bold text-gray-900 mt-2">
            {formatCurrency(metrics.totalTax)}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Total Discount</p>
          <h3 className="text-xl font-bold text-gray-900 mt-2">
            {formatCurrency(metrics.totalDiscount)}
          </h3>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-xs font-semibold">Net Profit</p>
          <h3 className="text-xl font-bold text-green-600 mt-2">
            {formatCurrency(metrics.netProfit)}
          </h3>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Sales Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Sales Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={SALES_TREND}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Line type="monotone" dataKey="sales" stroke="#f97316" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Payment Methods</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={PAYMENT_BREAKDOWN}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${formatCurrency(value)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {PAYMENT_BREAKDOWN.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Top Selling Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Quantity Sold</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Revenue</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">% of Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {TOP_PRODUCTS.map((product, idx) => {
                const percentage = (product.revenue / metrics.totalRevenue) * 100
                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="py-3 px-4 text-center text-gray-600">
                      {product.sold}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-900">
                      {formatCurrency(product.revenue)}
                    </td>
                    <td className="py-3 px-4 text-right text-gray-600">
                      {percentage.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
