"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Save, Eye, ImageIcon, Bold, Italic, List, Heading2, LinkIcon, FileText } from "lucide-react"
import { useBlog } from "@/lib/blog-context"

const categories = ["Prevención", "Tecnología", "Bienestar", "Nutrición", "Salud Mental"]

interface PostEditorProps {
  postId?: string
}

export function PostEditor({ postId }: PostEditorProps) {
  const router = useRouter()
  const { addPost, updatePost, getPost } = useBlog()

  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState("")
  const [readTime, setReadTime] = useState("5 min")
  const [status, setStatus] = useState<"published" | "draft">("draft")
  const [activeTab, setActiveTab] = useState("write")

  useEffect(() => {
    if (postId) {
      const post = getPost(postId)
      if (post) {
        setTitle(post.title)
        setExcerpt(post.excerpt)
        setContent(post.content)
        setCategory(post.category)
        setImage(post.image)
        setReadTime(post.readTime)
        setStatus(post.status || "published")
      }
    }
  }, [postId, getPost])

  const insertFormatting = (before: string, after = "") => {
    const textarea = document.getElementById("content") as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)
    const newText = content.substring(0, start) + before + selectedText + after + content.substring(end)

    setContent(newText)

    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, end + before.length)
    }, 0)
  }

  const handleSave = (saveStatus: "published" | "draft") => {
    const postData = {
      title,
      excerpt,
      content,
      category,
      image: image || "/placeholder.svg?key=qkfru",
      readTime,
      status: saveStatus,
    }

    if (postId) {
      updatePost(postId, postData)
    } else {
      addPost(postData)
    }

    router.push("/admin/posts")
  }

  const renderPreview = () => {
    return (
      <div
        className="prose prose-lg max-w-none
        prose-headings:font-semibold prose-headings:text-foreground
        prose-h2:text-xl prose-h2:mt-6 prose-h2:mb-3
        prose-p:text-muted-foreground prose-p:leading-relaxed
        prose-ul:text-muted-foreground
        prose-li:marker:text-primary"
      >
        <h1 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
          {title || "Título del artículo"}
        </h1>
        <p className="text-lg text-muted-foreground mb-6">{excerpt || "Extracto del artículo..."}</p>
        <div dangerouslySetInnerHTML={{ __html: content || "<p>Contenido del artículo...</p>" }} />
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Editor de Contenido</CardTitle>
              <Badge variant={status === "published" ? "default" : "secondary"}>
                {status === "published" ? "Publicado" : "Borrador"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título del Artículo</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Escribe un título atractivo..."
                className="text-lg font-medium"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Extracto</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Un breve resumen del artículo..."
                rows={2}
              />
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="write" className="gap-2">
                    <FileText className="w-4 h-4" />
                    Escribir
                  </TabsTrigger>
                  <TabsTrigger value="preview" className="gap-2">
                    <Eye className="w-4 h-4" />
                    Vista Previa
                  </TabsTrigger>
                </TabsList>

                {activeTab === "write" && (
                  <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => insertFormatting("<h2>", "</h2>")}
                      title="Encabezado"
                    >
                      <Heading2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => insertFormatting("<strong>", "</strong>")}
                      title="Negrita"
                    >
                      <Bold className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => insertFormatting("<em>", "</em>")}
                      title="Cursiva"
                    >
                      <Italic className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => insertFormatting("<ul>\n  <li>", "</li>\n</ul>")}
                      title="Lista"
                    >
                      <List className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => insertFormatting('<a href="URL">', "</a>")}
                      title="Enlace"
                    >
                      <LinkIcon className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              <TabsContent value="write" className="mt-4">
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escribe el contenido del artículo usando HTML básico para dar formato..."
                  rows={15}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Usa etiquetas HTML: {"<p>"}, {"<h2>"}, {"<ul><li>"}, {"<strong>"}, {"<em>"}
                </p>
              </TabsContent>

              <TabsContent value="preview" className="mt-4">
                <div className="min-h-[300px] bg-background border border-border rounded-lg p-6">{renderPreview()}</div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Publicar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Estado</Label>
              <Select value={status} onValueChange={(v: "published" | "draft") => setStatus(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Borrador</SelectItem>
                  <SelectItem value="published">Publicado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Button onClick={() => handleSave("published")} className="w-full bg-primary hover:bg-primary/90">
                <Save className="w-4 h-4 mr-2" />
                Publicar
              </Button>
              <Button variant="outline" onClick={() => handleSave("draft")} className="w-full">
                Guardar Borrador
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Detalles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tiempo de Lectura</Label>
              <Select value={readTime} onValueChange={setReadTime}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3 min">3 min</SelectItem>
                  <SelectItem value="5 min">5 min</SelectItem>
                  <SelectItem value="7 min">7 min</SelectItem>
                  <SelectItem value="10 min">10 min</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Imagen Destacada</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image">URL de la Imagen</Label>
              <Input
                id="image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/placeholder.svg?key=1xdmj"
              />
            </div>

            {image && (
              <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                <img src={image || "/placeholder.svg"} alt="Vista previa" className="w-full h-full object-cover" />
              </div>
            )}

            <Button variant="outline" className="w-full bg-transparent">
              <ImageIcon className="w-4 h-4 mr-2" />
              Subir Imagen
            </Button>
            <p className="text-xs text-muted-foreground">La subida de imágenes requiere conexión a tu API</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
