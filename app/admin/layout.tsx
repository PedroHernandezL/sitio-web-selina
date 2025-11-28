"use client"

import type React from "react"

import { AuthProvider } from "@/lib/auth-context"
import { BlogProvider } from "@/lib/blog-context"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <BlogProvider>{children}</BlogProvider>
    </AuthProvider>
  )
}
