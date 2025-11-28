"use client"

import { useAuth } from "@/lib/auth-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { DashboardStats } from "@/components/admin/dashboard-stats"
import { RecentPosts } from "@/components/admin/recent-posts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle, FileText, Users } from "lucide-react"

export default function AdminPage() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Dashboard" description="Bienvenida de vuelta, Dra. María" />
        <main className="flex-1 p-8 space-y-8">
          <DashboardStats />

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentPosts />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full justify-start bg-primary hover:bg-primary/90">
                  <Link href="/admin/posts/new" className="flex items-center gap-2">
                    <PlusCircle className="w-4 h-4" />
                    Nuevo Artículo
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full justify-start bg-transparent">
                  <Link href="/admin/posts" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Ver Artículos
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full justify-start bg-transparent">
                  <Link href="/admin/subscribers" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Ver Suscriptores
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
