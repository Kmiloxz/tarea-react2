"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Smile, Frown } from "lucide-react"

// ✅ Tipo personalizado para las actividades
type Actividad = {
  id: number
  nombre: string
  descripcion: string
  duracion: string
  precio: string
  imagen: string
}

// ✅ Datos base de ejemplo
const actividades: Actividad[] = [
  {
    id: 1,
    nombre: "Parapente en Medellín",
    descripcion:
      "Vuela sobre las montañas y disfruta de una vista impresionante del Valle de Aburrá. Una experiencia única para los amantes de la aventura y la naturaleza.",
    duracion: "2 horas",
    precio: "$180.000 COP",
    imagen:
      "https://tse2.mm.bing.net/th/id/OIP.WWjTy_TLz4660X7cmgmQcAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    nombre: "Buceo en San Andrés",
    descripcion:
      "Explora el mar de siete colores y descubre la vida marina del Caribe colombiano. Ideal para principiantes y aventureros del mar.",
    duracion: "3 horas",
    precio: "$250.000 COP",
    imagen:
      "https://tse1.mm.bing.net/th/id/OIP.qmAG6tecP8VxaqpTVj2FbgHaEc?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    nombre: "Tour gastronómico en Bogotá",
    descripcion:
      "Prueba los platos más tradicionales de la capital colombiana en un recorrido por los mejores restaurantes locales. Una experiencia para los amantes de la buena comida.",
    duracion: "4 horas",
    precio: "$150.000 COP",
    imagen:
      "https://receptivocolombia.com/wp-content/uploads/2023/12/Tour-Gastronomico-Bogota-636x426.png",
  },
]

export default function ActividadesPage() {
  const [actividadSeleccionada, setActividadSeleccionada] = useState<Actividad | null>(null)
  const [opinion, setOpinion] = useState<"feliz" | "triste" | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">Actividades Turísticas</h1>

      {/*actividades */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl">
        {actividades.map((actividad) => (
          <Card key={actividad.id} className="shadow-md hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>{actividad.nombre}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <img
                src={actividad.imagen}
                alt={actividad.nombre}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              <p className="text-gray-600 text-center line-clamp-3">
                {actividad.descripcion}
              </p>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-rose-500 hover:bg-rose-600 text-white transition-colors"
                onClick={() => setActividadSeleccionada(actividad)}
              >
                Ver más
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/*ver más información */}
      {actividadSeleccionada && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg bg-white shadow-2xl relative">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-800">
                {actividadSeleccionada.nombre}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <img
                src={actividadSeleccionada.imagen}
                alt={actividadSeleccionada.nombre}
                className="w-full h-64 object-cover rounded-md"
              />
              <p className="text-gray-700">{actividadSeleccionada.descripcion}</p>
              <div className="flex justify-between text-gray-600">
                <span>Duración: {actividadSeleccionada.duracion}</span>
                <span className="font-semibold text-gray-800">
                  Precio: {actividadSeleccionada.precio}
                </span>
              </div>

              {/* Opinión */}
              <div className="flex justify-center gap-6 mt-4">
                <button
                  onClick={() => setOpinion("feliz")}
                  className={`flex flex-col items-center ${
                    opinion === "feliz" ? "text-green-600" : "text-gray-400"
                  } hover:text-green-600 transition`}
                >
                  <Smile size={32} />
                  <span className="text-xs">Me gustó</span>
                </button>

                <button
                  onClick={() => setOpinion("triste")}
                  className={`flex flex-col items-center ${
                    opinion === "triste" ? "text-red-500" : "text-gray-400"
                  } hover:text-red-500 transition`}
                >
                  <Frown size={32} />
                  <span className="text-xs">No me gustó</span>
                </button>
              </div>
            </CardContent>

            <CardFooter className="flex justify-center mt-4">
              <Button
                variant="outline"
                onClick={() => setActividadSeleccionada(null)}
                className="w-full"
              >
                Cerrar
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
