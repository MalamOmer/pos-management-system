const { PrismaClient } = require("@prisma/client")
const bcrypt = require("bcryptjs")

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: "Drinks" },
      update: {},
      create: {
        name: "Drinks",
        description: "Beverages and soft drinks",
        color: "#3b82f6",
        icon: "Droplet",
        productsCount: 0,
      },
    }),
    prisma.category.upsert({
      where: { name: "Food" },
      update: {},
      create: {
        name: "Food",
        description: "Food items and snacks",
        color: "#f59e0b",
        icon: "UtensilsCrossed",
        productsCount: 0,
      },
    }),
    prisma.category.upsert({
      where: { name: "Dairy" },
      update: {},
      create: {
        name: "Dairy",
        description: "Dairy products",
        color: "#ec4899",
        icon: "Milk",
        productsCount: 0,
      },
    }),
    prisma.category.upsert({
      where: { name: "Groceries" },
      update: {},
      create: {
        name: "Groceries",
        description: "General grocery items",
        color: "#8b5cf6",
        icon: "ShoppingBag",
        productsCount: 0,
      },
    }),
  ])

  console.log("Created categories:", categories.length)

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10)
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@posmanager.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@posmanager.com",
      password: adminPassword,
      role: "ADMIN",
      phone: "+1234567890",
    },
  })

  console.log("Created admin user:", adminUser.email)

  // Create manager user
  const managerPassword = await bcrypt.hash("manager123", 10)
  const managerUser = await prisma.user.upsert({
    where: { email: "manager@posmanager.com" },
    update: {},
    create: {
      name: "Manager User",
      email: "manager@posmanager.com",
      password: managerPassword,
      role: "MANAGER",
      phone: "+1234567891",
    },
  })

  console.log("Created manager user:", managerUser.email)

  // Create cashier user
  const cashierPassword = await bcrypt.hash("cashier123", 10)
  const cashierUser = await prisma.user.upsert({
    where: { email: "cashier@posmanager.com" },
    update: {},
    create: {
      name: "Cashier User",
      email: "cashier@posmanager.com",
      password: cashierPassword,
      role: "CASHIER",
      phone: "+1234567892",
    },
  })

  console.log("Created cashier user:", cashierUser.email)

  // Create employee records
  await prisma.employee.upsert({
    where: { userId: adminUser.id },
    update: {},
    create: {
      userId: adminUser.id,
      employeeId: "EMP-001",
      position: "Store Manager",
      shift: "Morning",
      salary: 50000,
      hireDate: new Date("2023-01-01"),
    },
  })

  await prisma.employee.upsert({
    where: { userId: cashierUser.id },
    update: {},
    create: {
      userId: cashierUser.id,
      employeeId: "EMP-002",
      position: "Cashier",
      shift: "Evening",
      salary: 24000,
      hireDate: new Date("2023-06-15"),
    },
  })

  // Create products
  const products = [
    {
      name: "Coca Cola 2L",
      sku: "CC-2L",
      description: "Refreshing cola drink",
      price: 15,
      costPrice: 10,
      categoryId: categories[0].id,
      barcode: "1234567890",
      stock: 120,
      minStock: 10,
      maxStock: 200,
      unit: "piece",
      taxRate: 5,
    },
    {
      name: "Bread Loaf",
      sku: "BR-LF",
      description: "Fresh bread loaf",
      price: 10,
      costPrice: 5,
      categoryId: categories[1].id,
      barcode: "1234567891",
      stock: 45,
      minStock: 10,
      maxStock: 100,
      unit: "piece",
      taxRate: 3,
    },
    {
      name: "Milk 1L",
      sku: "MK-1L",
      description: "Fresh milk",
      price: 7,
      costPrice: 4,
      categoryId: categories[2].id,
      barcode: "1234567892",
      stock: 30,
      minStock: 20,
      maxStock: 80,
      unit: "liter",
      taxRate: 0,
    },
    {
      name: "Eggs Dozen",
      sku: "EG-DZ",
      description: "Farm fresh eggs",
      price: 20,
      costPrice: 12,
      categoryId: categories[2].id,
      barcode: "1234567893",
      stock: 50,
      minStock: 15,
      maxStock: 120,
      unit: "dozen",
      taxRate: 5,
    },
    {
      name: "Chocolate Bar",
      sku: "CH-BR",
      description: "Delicious chocolate",
      price: 6,
      costPrice: 2.5,
      categoryId: categories[1].id,
      barcode: "1234567894",
      stock: 200,
      minStock: 50,
      maxStock: 300,
      unit: "piece",
      taxRate: 8,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    })
  }

  console.log("Created products:", products.length)

  // Create customers
  const customers = [
    {
      name: "John Doe",
      email: "john@example.com",
      phone: "+1234567890",
      address: "123 Main Street",
      loyaltyPoints: 500,
      totalSpent: 2500,
    },
    {
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1234567891",
      address: "456 Oak Avenue",
      loyaltyPoints: 750,
      totalSpent: 3800,
    },
    {
      name: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1234567892",
      address: "789 Elm Street",
      loyaltyPoints: 300,
      totalSpent: 1500,
    },
  ]

  for (const customer of customers) {
    await prisma.customer.upsert({
      where: { email: customer.email },
      update: {},
      create: customer,
    })
  }

  console.log("Created customers:", customers.length)

  console.log("Seeding completed successfully!")
}

main()
  .catch((e) => {
    console.error("Seeding error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
