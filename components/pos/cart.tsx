"use client"

import { useState } from "react"
import { Trash2, Plus, Minus, Download } from "lucide-react"
import { formatCurrency, calculateTax, generateOrderNumber } from "@/lib/utils"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface CartProps {
  items: CartItem[]
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemoveItem: (itemId: string) => void
  onClearCart: () => void
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartProps) {
  const [discountPercent, setDiscountPercent] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("CASH")
  const [customerEmail, setCustomerEmail] = useState("")

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const taxAmount = calculateTax(subtotal, 5) // 5% tax
  const discountAmount = (subtotal * discountPercent) / 100
  const total = subtotal + taxAmount - discountAmount

  const handleProcessSale = async () => {
    if (items.length === 0) {
      alert("Cart is empty!")
      return
    }

    try {
      const orderData = {
        orderNumber: generateOrderNumber(),
        items: items.map((item) => ({
          ...item,
          costPrice: item.price,
          taxRate: 5,
        })),
        subtotal,
        taxAmount,
        discountAmount,
        total,
        paymentMethod,
      }

      console.log("Order processed:", orderData)
      alert(`Order ${orderData.orderNumber} processed successfully!`)
      onClearCart()
      setDiscountPercent(0)
      setPaymentMethod("CASH")
      setCustomerEmail("")
    } catch (error) {
      console.error("Error processing order:", error)
      alert("Error processing order")
    }
  }

  return (
    <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
        <p className="text-sm text-gray-600 mt-1">{items.length} items</p>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {items.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-center">Cart is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-orange-600 font-semibold text-sm">
                    {formatCurrency(item.price)} x {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1 text-gray-400 hover:text-red-600 transition-smooth"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="p-1 hover:bg-white rounded transition-smooth"
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:bg-white rounded transition-smooth"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <p className="font-bold text-gray-900">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Customer and Discount Section */}
      {items.length > 0 && (
        <div className="border-t border-gray-200 p-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Customer Email (optional)
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="customer@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Discount (%)
            </label>
            <input
              type="number"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Math.max(0, Number(e.target.value)))}
              min="0"
              max="100"
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Totals */}
          <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax (5%):</span>
              <span className="font-semibold">{formatCurrency(taxAmount)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Discount:</span>
                <span className="font-semibold text-green-600">
                  -{formatCurrency(discountAmount)}
                </span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-orange-600">{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["CASH", "CARD", "MOBILE", "SPLIT"].map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 rounded-lg text-xs font-medium transition-smooth ${
                    paymentMethod === method
                      ? "bg-orange-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleProcessSale}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-smooth flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Process Sale
            </button>
          </div>

          <button
            onClick={onClearCart}
            className="w-full bg-gray-300 text-gray-900 py-2 rounded-lg font-medium hover:bg-gray-400 transition-smooth"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  )
}
