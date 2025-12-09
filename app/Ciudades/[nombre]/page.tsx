"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";

export default function Ciudad() {
  const params = useParams();
  const ciudad = params?.nombre;

  return (
       <div className="fixed inset-0 flex items-center justify-center bg-gray-100">
    <div className="min-h-screen bg-red-50 flex flex-col items-center justify-center p-6">

      {/* Botón volver */}
      <Link
        href="/proyecto"
        className="flex items-center gap-2 text-red-700 font-medium hover:text-red-900 mb-6"
      >
        <ArrowLeft size={16} /> Volver a Ciudades
      </Link>

      {/* Tarjeta principal */}
      <Card className="w-full max-w-md bg-white border border-red-200 shadow-md rounded-lg">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl font-bold text-red-700 capitalize">
            {ciudad}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center text-red-800">
          <p className="mb-3">
            Información dinámica para la ciudad <span className="font-semibold">{ciudad}</span>
          </p>
          <div className="bg-red-100 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-700">
              <strong>Ruta dinámica:</strong> /proyecto/ciudades/{ciudad}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Imagen decorativa */}
      <div className="w-full max-w-md h-64 mt-6 overflow-hidden rounded-lg border border-red-200 shadow-sm">
        <img
          src="/imagencita.jfif"
          alt="Imagen de la ciudad"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Información adicional */}
      <p className="mt-4 text-red-700 text-sm text-center">
        Página demostrativa - Parámetro dinámico: <strong>{ciudad}</strong>
      </p>
    </div>
    </div>
  );
}
