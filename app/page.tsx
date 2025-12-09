"use client"

import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"

export default function Home() {
  const tours = [
    {
      id: 1,
      ciudad: "Medellín",
      titulo: "Tour a Guatapé con barco, desayuno y almuerzo",
      duracion: "10.5 horas",
      comida: "Comida incluida",
      precio: "151.400 COP",
      rating: 4.9,
      opiniones: 11153,
      imagen:
        "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=center,quality=60,width=535,height=400,dpr=1/tour_img/fd506e23fd6fb66d.jpeg",
      destacado: true,
    },
    {
      id: 2,
      ciudad: "Cartagena",
      titulo: "Islas del Rosario con almuerzo y playa",
      duracion: "7 horas",
      comida: "Comida incluida",
      precio: "257.800 COP",
      rating: 4.6,
      opiniones: 3964,
      imagen:
        "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=center,quality=60,width=535,height=400,dpr=1/tour_img/2749e9523b371271.png",
    },
    {
      id: 3,
      ciudad: "Zipaquirá",
      titulo: "Catedral de Sal + Lago Guatavita con recogida",
      duracion: "12 horas",
      comida: "Sin colas",
      precio: "234.500 COP",
      rating: 4.8,
      opiniones: 350,
      imagen:
        "https://cdn.getyourguide.com/image/format=auto,fit=contain,gravity=center,quality=60,width=1440,height=650,dpr=1/tour_img/36044439b41d88cbc89ca4f4541d291bcaec5c076f7798ecb7d575ba0742ae25.jpeg",
    },
    {
      id: 4,
      ciudad: "Cartagena",
      titulo: "Snorkel y acuario en el archipiélago del Rosario",
      duracion: "7 horas",
      comida: "Comida incluida",
      precio: "256.800 COP",
      rating: 4.8,
      opiniones: 687,
      imagen:
        "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=center,quality=60,width=535,height=400,dpr=1/tour_img/18cd039cf052a34c5a60b157c153d9818730973bc51d0c3b606c9f9cac97926f.jpg",
    },
  ]

  const categorias = [
    {
      titulo: "Atracciones turísticas más populares",
      lugares: [
        { nombre: "La Piedra del Peñol", tours: 20 },
        { nombre: "Museo del Oro", tours: 35 },
        { nombre: "Cerro de Monserrate", tours: 27 },
        { nombre: "Islas del Rosario", tours: 18 },
        { nombre: "Comuna 13", tours: 15 },
        { nombre: "Catedral de Sal de Zipaquirá", tours: 22 },
      ],
    },
    {
      titulo: "Destinos más populares",
      lugares: [
        { nombre: "Medellín", tours: 56 },
        { nombre: "Cartagena", tours: 43 },
        { nombre: "Bogotá", tours: 48 },
        { nombre: "Barranquilla", tours: 20 },
        { nombre: "Santa Marta", tours: 37 },
        { nombre: "San Andrés", tours: 24 },
      ],
    },
    {
      titulo: "Categorías más populares",
      lugares: [
        { nombre: "Tours de ciudad", tours: 50 },
        { nombre: "Aventura y naturaleza", tours: 33 },
        { nombre: "Cultura e historia", tours: 27 },
        { nombre: "Excursiones de un día", tours: 42 },
        { nombre: "Actividades acuáticas", tours: 30 },
        { nombre: "Gastronomía local", tours: 25 },
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Título principal */}
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
          Explora 360 🇨🇴
        </h1>

        {/* Tarjetas de tours */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-200"
            >
              {/* Imagen */}
              <div className="relative">
                <img
                  src={tour.imagen}
                  alt={tour.titulo}
                  className="w-full h-52 object-cover"
                />
                {tour.destacado && (
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                    Nuestra elección
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col justify-between h-44">
                <div>
                  <h3 className="text-sm text-gray-500 font-medium">
                    {tour.ciudad}
                  </h3>
                  <h2 className="text-lg font-semibold text-gray-800 mt-1">
                    {tour.titulo}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {tour.comida} • {tour.duracion}
                  </p>
                </div>

                {/* Rating y precio */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center text-yellow-500">
                    <Star size={16} fill="currentColor" />
                    <span className="ml-1 text-sm text-gray-700 font-medium">
                      {tour.rating}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({tour.opiniones.toLocaleString()})
                    </span>
                  </div>
                  <p className="text-blue-700 font-semibold text-sm">
                    Desde {tour.precio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botón */}
        <div className="flex justify-center mt-12">
          <Link
            href="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-md transition"
          >
            Ver más tours
          </Link>
        </div>
      </div>

      {/* 🔵 SECCIÓN INFERIOR DE CATEGORÍAS (tipo GetYourGuide) */}
      <section className="mt-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-12 px-4">
          <div className="grid gap-12 md:grid-cols-3">
            {categorias.map((cat) => (
              <div key={cat.titulo}>
                <h3 className="text-blue-700 font-semibold text-lg mb-4 border-b-2 border-blue-600 pb-1">
                  {cat.titulo}
                </h3>
                <ul className="space-y-2">
                  {cat.lugares.map((lugar) => (
                    <li
                      key={lugar.nombre}
                      className="text-gray-700 hover:text-blue-600 cursor-pointer text-sm flex justify-between"
                    >
                      <span>{lugar.nombre}</span>
                      <span className="text-gray-400">
                        {lugar.tours} tours
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
