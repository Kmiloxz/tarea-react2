"use client"

import { useState } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const comentarios = [
  {
    nombre: "Laura Garcia",
    ciudad: "Medellín",
    texto:
      "Una experiencia increíble. La ciudad es hermosa y la gente muy amable. Definitivamente volveré pronto.",
    estrellas: 4,
  },
  {
    nombre: "Carlos Pérez",
    ciudad: "Cartagena",
    texto:
      "Las playas son espectaculares y la comida deliciosa. Me encantó el ambiente caribeño.",
    estrellas: 5,
  },
  {
    nombre: "Cristiano ",
    ciudad: "Bogotá",
    texto:
      "Una capital llena de cultura, museos y lugares hermosos. A veces el clima es frío, pero vale la pena.",
    estrellas: 5,
  },
  {
    nombre: "Santiago IV",
    ciudad: "San Andrés",
    texto:
      "El mar de siete colores es una maravilla. Ideal para relajarse y disfrutar del sol.",
    estrellas: 4,
  },
]

export default function DashboardComentarios() {
  const [index, setIndex] = useState(0)
  const total = comentarios.length

  const anterior = () => {
    setIndex((prev) => (prev === 0 ? total - 1 : prev - 1))
  }

  const siguiente = () => {
    setIndex((prev) => (prev === total - 1 ? 0 : prev + 1))
  }

  const comentario = comentarios[index]

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <Card className="w-full max-w-md text-center shadow-lg">
        <CardHeader>
          <h2 className="text-2xl font-semibold text-gray-800">
            Opiniones de viajeros
          </h2>
        </CardHeader>

        <CardContent>
          <p className="text-gray-600 italic mb-4">{comentario.texto}</p>

          <div className="flex justify-center mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < comentario.estrellas ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <p className="font-semibold text-gray-800">{comentario.nombre}</p>
          <p className="text-sm text-gray-500">{comentario.ciudad}</p>

          <div className="flex justify-between mt-6">
            <Button
              onClick={anterior}
              variant="outline"
              className="flex items-center gap-1 border-gray-300 hover:bg-gray-100"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>

            <Button
              onClick={siguiente}
              variant="outline"
              className="flex items-center gap-1 border-gray-300 hover:bg-gray-100"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
