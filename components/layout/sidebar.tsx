"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import {
  ShoppingCart,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  BarChart3,
  Users2,
  LogOut,
  ChevronDown,
  Warehouse,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  userRole: string
  userName: string
}

export default function Sidebar({ userRole, userName }: SidebarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  const menuItems = {
    ADMIN: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "POS Terminal",
        href: "/dashboard/pos",
        icon: ShoppingCart,
      },
      {
        label: "Products",
        href: "/dashboard/products",
        icon: Package,
      },
      {
        label: "Inventory",
        href: "/dashboard/inventory",
        icon: Warehouse,
      },
      {
        label: "Orders",
        href: "/dashboard/orders",
        icon: ShoppingBag,
      },
      {
        label: "Customers",
        href: "/dashboard/customers",
        icon: Users,
      },
      {
        label: "Employees",
        href: "/dashboard/employees",
        icon: Users2,
      },
      {
        label: "Reports",
        href: "/dashboard/reports",
        icon: BarChart3,
      },
    ],
    MANAGER: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "POS Terminal",
        href: "/dashboard/pos",
        icon: ShoppingCart,
      },
      {
        label: "Products",
        href: "/dashboard/products",
        icon: Package,
      },
      {
        label: "Inventory",
        href: "/dashboard/inventory",
        icon: Warehouse,
      },
      {
        label: "Orders",
        href: "/dashboard/orders",
        icon: ShoppingBag,
      },
      {
        label: "Reports",
        href: "/dashboard/reports",
        icon: BarChart3,
      },
    ],
    CASHIER: [
      {
        label: "POS Terminal",
        href: "/dashboard/pos",
        icon: ShoppingCart,
      },
      {
        label: "Orders",
        href: "/dashboard/orders",
        icon: ShoppingBag,
      },
    ],
  }

  const items = menuItems[userRole as keyof typeof menuItems] || []

  return (
    <aside
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col",
        isOpen ? "w-64" : "w-20"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-600 text-white">
            <ShoppingCart className="w-5 h-5" />
          </div>
          {isOpen && (
            <span className="font-bold text-gray-900 text-lg">ShopPOS</span>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-gray-100 rounded-lg transition-smooth"
        >
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform",
              !isOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-smooth",
                  isActive
                    ? "bg-orange-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-200 p-3">
        {isOpen && (
          <div className="mb-3 px-3 py-2">
            <p className="text-xs text-gray-600">Logged in as</p>
            <p className="text-sm font-semibold text-gray-900 truncate">
              {userName}
            </p>
            <p className="text-xs text-gray-500">{userRole}</p>
          </div>
        )}
        <button
          onClick={() => signOut({ redirect: true })}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-700 transition-smooth",
            isOpen && "justify-start"
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  )
}
