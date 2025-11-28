"use client"

import { useAuth } from "@/lib/auth-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { PostEditor } from "@/components/admin/post-editor"

export default function NewPostPage() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Nuevo Artículo" description="Crea un nuevo artículo para tu blog" />
        <main className="flex-1 p-8">
          <PostEditor />
        </main>
      </div>
    </div>
  )
}
