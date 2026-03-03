"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2 } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

interface Employee {
  id: string
  name: string
  employeeId: string
  position: string
  shift: string
  email: string
  hireDate: string
  salary: number
  status: "Active" | "Inactive"
}

const MOCK_EMPLOYEES: Employee[] = [
  {
    id: "1",
    name: "John Smith",
    employeeId: "EMP001",
    position: "Cashier",
    shift: "Morning (6AM-2PM)",
    email: "john@company.com",
    hireDate: "2023-01-15",
    salary: 24000,
    status: "Active",
  },
  {
    id: "2",
    name: "Jane Wilson",
    employeeId: "EMP002",
    position: "Manager",
    shift: "Evening (2PM-10PM)",
    email: "jane@company.com",
    hireDate: "2022-06-20",
    salary: 36000,
    status: "Active",
  },
  {
    id: "3",
    name: "Mike Davis",
    employeeId: "EMP003",
    position: "Cashier",
    shift: "Night (10PM-6AM)",
    email: "mike@company.com",
    hireDate: "2023-03-10",
    salary: 24000,
    status: "Active",
  },
  {
    id: "4",
    name: "Sarah Johnson",
    employeeId: "EMP004",
    position: "Stock Manager",
    shift: "Morning (6AM-2PM)",
    email: "sarah@company.com",
    hireDate: "2022-11-05",
    salary: 30000,
    status: "Active",
  },
  {
    id: "5",
    name: "Tom Anderson",
    employeeId: "EMP005",
    position: "Cashier",
    shift: "Evening (2PM-10PM)",
    email: "tom@company.com",
    hireDate: "2023-02-01",
    salary: 24000,
    status: "Inactive",
  },
]

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")

  const filteredEmployees = MOCK_EMPLOYEES.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "All" || employee.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employees</h1>
          <p className="text-gray-600 text-sm mt-1">
            Total: {filteredEmployees.length} employees
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-smooth">
          <Plus className="w-5 h-5" />
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Employee ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Position</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Shift</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Salary</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center text-xs font-bold">
                        {employee.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{employee.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{employee.employeeId}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{employee.position}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{employee.shift}</td>
                  <td className="py-3 px-4 text-gray-600">{employee.email}</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatCurrency(employee.salary / 12)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      employee.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {employee.status}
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
