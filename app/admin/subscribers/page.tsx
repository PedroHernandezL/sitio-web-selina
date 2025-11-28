"use client"

import { useAuth } from "@/lib/auth-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { SubscribersList } from "@/components/admin/subscribers-list"

export default function SubscribersPage() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Suscriptores" description="Gestiona los suscriptores de tu newsletter" />
        <main className="flex-1 p-8">
          <SubscribersList />
        </main>
      </div>
    </div>
  )
}
