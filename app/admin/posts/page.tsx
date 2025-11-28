"use client"

import { useAuth } from "@/lib/auth-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { PostsList } from "@/components/admin/posts-list"

export default function PostsPage() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Artículos" description="Gestiona los artículos de tu blog" />
        <main className="flex-1 p-8">
          <PostsList />
        </main>
      </div>
    </div>
  )
}
