"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useBlog } from "@/lib/blog-context"

export function RecentPosts() {
  const { posts } = useBlog()
  const recentPosts = posts.slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Artículos Recientes</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/posts" className="flex items-center gap-1">
            Ver todos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/admin/posts/${post.id}`}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="relative w-16 h-12 rounded overflow-hidden bg-muted flex-shrink-0">
                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{post.title}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
              <Badge
                variant={post.status === "published" ? "default" : "secondary"}
                className={post.status === "published" ? "bg-green-500/10 text-green-600 border-green-500/20" : ""}
              >
                {post.status === "published" ? "Publicado" : "Borrador"}
              </Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
