"use client"

import { useState, useEffect } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  AlertTriangle,
  TrendingUp,
} from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface StatCard {
  label: string
  value: string | number
  icon: React.ReactNode
  trend?: string
  color: string
}

interface RecentTransaction {
  id: string
  orderNumber: string
  amount: number
  paymentMethod: string
  status: string
  time: string
}

interface TopProduct {
  name: string
  sold: number
  revenue: number
  stock: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatCard[]>([])
  const [chartData, setChartData] = useState([])
  const [recentTransactions, setRecentTransactions] = useState<RecentTransaction[]>([])
  const [topProducts, setTopProducts] = useState<TopProduct[]>([])

  useEffect(() => {
    setStats([
      {
        label: "Today's Sales",
        value: formatCurrency(2450),
        icon: <DollarSign className="w-6 h-6" />,
        trend: "+12.5%",
        color: "bg-blue-100 text-blue-600",
      },
      {
        label: "Orders Today",
        value: "24",
        icon: <ShoppingCart className="w-6 h-6" />,
        trend: "+8%",
        color: "bg-green-100 text-green-600",
      },
      {
        label: "Items Sold",
        value: "156",
        icon: <Package className="w-6 h-6" />,
        trend: "+15%",
        color: "bg-purple-100 text-purple-600",
      },
      {
        label: "Active Customers",
        value: "18",
        icon: <Users className="w-6 h-6" />,
        trend: "+5%",
        color: "bg-orange-100 text-orange-600",
      },
    ])

    setChartData([
      { day: "Mon", sales: 1200 },
      { day: "Tue", sales: 1400 },
      { day: "Wed", sales: 980 },
      { day: "Thu", sales: 1800 },
      { day: "Fri", sales: 2100 },
      { day: "Sat", sales: 2450 },
      { day: "Sun", sales: 1800 },
    ])

    setRecentTransactions([
      {
        id: "1",
        orderNumber: "ORD-001",
        amount: 150.5,
        paymentMethod: "CASH",
        status: "COMPLETED",
        time: "14:32",
      },
      {
        id: "2",
        orderNumber: "ORD-002",
        amount: 280.0,
        paymentMethod: "CARD",
        status: "COMPLETED",
        time: "14:28",
      },
      {
        id: "3",
        orderNumber: "ORD-003",
        amount: 95.75,
        paymentMethod: "MOBILE",
        status: "COMPLETED",
        time: "14:15",
      },
      {
        id: "4",
        orderNumber: "ORD-004",
        amount: 450.0,
        paymentMethod: "CARD",
        status: "COMPLETED",
        time: "13:45",
      },
      {
        id: "5",
        orderNumber: "ORD-005",
        amount: 178.25,
        paymentMethod: "CASH",
        status: "COMPLETED",
        time: "13:20",
      },
    ])

    setTopProducts([
      { name: "Coca Cola 2L", sold: 45, revenue: 675, stock: 120 },
      { name: "Bread Loaf", sold: 38, revenue: 380, stock: 45 },
      { name: "Milk 1L", sold: 35, revenue: 245, stock: 30 },
      { name: "Eggs Dozen", sold: 28, revenue: 560, stock: 50 },
      { name: "Chocolate Bar", sold: 52, revenue: 312, stock: 200 },
    ])
  }, [])

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-600"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </h3>
                {stat.trend && (
                  <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {stat.trend}
                  </p>
                )}
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Revenue - Last 7 Days
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Bar dataKey="sales" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            Low Stock Alerts
          </h2>
          <div className="space-y-3">
            {[
              { name: "Milk 1L", current: 8, min: 10 },
              { name: "Eggs Dozen", current: 5, min: 20 },
              { name: "Bread Loaf", current: 3, min: 15 },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-yellow-700 mt-1">
                  {item.current} / {item.min} units
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Top Selling Products
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-3 font-semibold text-gray-700">
                    Product
                  </th>
                  <th className="text-right py-3 px-3 font-semibold text-gray-700">
                    Sold
                  </th>
                  <th className="text-right py-3 px-3 font-semibold text-gray-700">
                    Revenue
                  </th>
                  <th className="text-right py-3 px-3 font-semibold text-gray-700">
                    Stock
                  </th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-3 font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="text-right py-3 px-3 text-gray-600">
                      {product.sold}
                    </td>
                    <td className="text-right py-3 px-3 text-gray-900 font-semibold">
                      {formatCurrency(product.revenue)}
                    </td>
                    <td className="text-right py-3 px-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                        {product.stock}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Recent Transactions
          </h2>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-smooth"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {transaction.orderNumber}
                  </p>
                  <p className="text-xs text-gray-500">
                    {transaction.paymentMethod}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-gray-500">{transaction.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
