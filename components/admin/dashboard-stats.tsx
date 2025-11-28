"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Users, Eye, TrendingUp } from "lucide-react"
import { useBlog } from "@/lib/blog-context"

export function DashboardStats() {
  const { posts } = useBlog()

  const publishedPosts = posts.filter((p) => p.status === "published").length
  const draftPosts = posts.filter((p) => p.status === "draft").length

  const stats = [
    {
      title: "Artículos Publicados",
      value: publishedPosts.toString(),
      description: `${draftPosts} borradores`,
      icon: FileText,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Suscriptores",
      value: "248",
      description: "+12 este mes",
      icon: Users,
      color: "bg-green-500/10 text-green-600",
    },
    {
      title: "Visitas del Blog",
      value: "1,429",
      description: "+18% vs mes anterior",
      icon: Eye,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Engagement",
      value: "4.2%",
      description: "Tasa de conversión",
      icon: TrendingUp,
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
