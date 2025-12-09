"use client"

import Link from "next/link"
import { MessageSquare, AlertTriangle, ThumbsUp, HelpCircle } from "lucide-react"

export default function PQRSPage() {
  const opciones = [
    {
      id: 1,
      icono: <MessageSquare className="w-10 h-10 text-blue-600" />,
      titulo: "Peticion",
      descripcion:
        "Solicita información, servicios o trámites relacionados con nuestros destinos turísticos.",
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: 2,
      icono: <AlertTriangle className="w-10 h-10 text-red-600" />,
      titulo: "Queja",
      descripcion:
        "Informa una inconformidad o mal servicio recibido durante alguna experiencia o atención.",
      color: "bg-red-100 border-red-300",
    },
    {
      id: 3,
      icono: <HelpCircle className="w-10 h-10 text-yellow-600" />,
      titulo: "Reclamo",
      descripcion:
        "Expón un problema o solicita solución frente a un daño o inconveniente ocurrido.",
      color: "bg-yellow-100 border-yellow-300",
    },
    {
      id: 4,
      icono: <ThumbsUp className="w-10 h-10 text-green-600" />,
      titulo: "Sugerencia",
      descripcion:
        "Déjanos tus ideas o recomendaciones para mejorar nuestros servicios y experiencias.",
      color: "bg-green-100 border-green-300",
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Encabezado */}
        <h1 className="text-4xl font-bold text-blue-700 mb-4">Sección PQRS</h1>
        <p className="text-gray-600 text-lg mb-12">
          Tu opinión es importante para nosotros. Selecciona el tipo de solicitud que deseas realizar:
        </p>

        {/* Tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {opciones.map((op) => (
            <div
              key={op.id}
              className={`rounded-2xl border shadow-md hover:shadow-lg transition p-6 flex flex-col items-center justify-center ${op.color}`}
            >
              <div className="mb-4">{op.icono}</div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {op.titulo}
              </h2>
              <p className="text-gray-600 text-sm text-center leading-relaxed">
                {op.descripcion}
              </p>
              <Link
                href={`/Ayuda/formulario/${op.titulo.toLowerCase()}`}
                className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Enviar {op.titulo}
              </Link>
            </div>
          ))}
        </div>

        {/* Volver */}
        <div className="mt-12">
          <Link
            href="/"
            className="inline-block text-blue-700 hover:text-blue-900 font-medium"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
