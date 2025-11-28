"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { blogPosts as initialPosts } from "./mock-data"

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  category: string
  date: string
  readTime: string
  author: string
  status?: "published" | "draft"
}

interface BlogContextType {
  posts: BlogPost[]
  addPost: (post: Omit<BlogPost, "id" | "date" | "author">) => void
  updatePost: (id: string, post: Partial<BlogPost>) => void
  deletePost: (id: string) => void
  getPost: (id: string) => BlogPost | undefined
}

const BlogContext = createContext<BlogContextType | undefined>(undefined)

export function BlogProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts.map((p) => ({ ...p, status: "published" as const })))

  const addPost = (post: Omit<BlogPost, "id" | "date" | "author">) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      author: "Dra. María Valencia",
    }
    setPosts((prev) => [newPost, ...prev])
  }

  const updatePost = (id: string, updates: Partial<BlogPost>) => {
    setPosts((prev) => prev.map((post) => (post.id === id ? { ...post, ...updates } : post)))
  }

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((post) => post.id !== id))
  }

  const getPost = (id: string) => {
    return posts.find((post) => post.id === id)
  }

  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>{children}</BlogContext.Provider>
  )
}

export function useBlog() {
  const context = useContext(BlogContext)
  if (context === undefined) {
    throw new Error("useBlog must be used within a BlogProvider")
  }
  return context
}
