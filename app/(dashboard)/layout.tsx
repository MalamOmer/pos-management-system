import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar userRole={session.user.role} userName={session.user.name} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userName={session.user.name} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
