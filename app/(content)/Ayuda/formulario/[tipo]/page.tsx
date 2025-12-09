"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { useState } from "react"

export default function FormularioPQRS() {
  const { tipo } = useParams<{ tipo: string }>()
const tipoTexto = tipo ? tipo.charAt(0).toUpperCase() + tipo.slice(1) : "Formulario"


  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    descripcion: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(` Tu ${tipoTexto} ha sido enviada correctamente.`)
    setFormData({ nombre: "", correo: "", descripcion: "" })
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
          Formulario de {tipoTexto}
        </h1>
        <p className="text-gray-600 text-center mb-10">
          Por favor completa la siguiente información. Nos pondremos en contacto contigo lo antes posible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre completo
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="correo" className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              id="correo"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">
              Describe tu {tipoTexto.toLowerCase()}
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={5}
              value={formData.descripcion}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
          >
            Enviar {tipoTexto}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link href="/Ayuda" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            ← Volver a PQRS
          </Link>
        </div>
      </div>
    </main>
  )
}
