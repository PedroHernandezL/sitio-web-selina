"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, Mail, Users } from "lucide-react"

// Datos de ejemplo
const mockSubscribers = [
  { id: "1", email: "maria.lopez@email.com", date: "2024-01-15", status: "active" },
  { id: "2", email: "carlos.ruiz@email.com", date: "2024-01-14", status: "active" },
  { id: "3", email: "ana.martinez@email.com", date: "2024-01-12", status: "active" },
  { id: "4", email: "pedro.sanchez@email.com", date: "2024-01-10", status: "active" },
  { id: "5", email: "laura.garcia@email.com", date: "2024-01-08", status: "unsubscribed" },
  { id: "6", email: "jose.fernandez@email.com", date: "2024-01-05", status: "active" },
  { id: "7", email: "sofia.hernandez@email.com", date: "2024-01-03", status: "active" },
  { id: "8", email: "diego.torres@email.com", date: "2024-01-01", status: "active" },
]

export function SubscribersList() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredSubscribers = mockSubscribers.filter((sub) =>
    sub.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const activeCount = mockSubscribers.filter((s) => s.status === "active").length

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mockSubscribers.length}</p>
                <p className="text-sm text-muted-foreground">Total suscriptores</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-500/10">
                <Mail className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{activeCount}</p>
                <p className="text-sm text-muted-foreground">Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10">
                <Download className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <Button variant="outline" size="sm">
                  Exportar CSV
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-lg">Lista de Suscriptores</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Fecha de Suscripción</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscribers.map((subscriber) => (
                <TableRow key={subscriber.id}>
                  <TableCell className="font-medium">{subscriber.email}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(subscriber.date).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={subscriber.status === "active" ? "default" : "secondary"}
                      className={
                        subscriber.status === "active" ? "bg-green-500/10 text-green-600 border-green-500/20" : ""
                      }
                    >
                      {subscriber.status === "active" ? "Activo" : "Dado de baja"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground text-center">
        La gestión de suscriptores requiere conexión a tu API de email marketing
      </p>
    </div>
  )
}
