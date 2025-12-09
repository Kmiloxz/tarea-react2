"use client"

import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import Link from "next/link"
import "./estilos.css"

export default function Medellin() {
  return (
    <div className="pagina-medellin py-10 px-6 flex flex-col items-center min-h-screen">
      <div className="w-full max-w-4xl flex flex-col gap-8">

        {/* ---------- Imagen Principal ---------- */}
        <div className="w-full rounded-xl overflow-hidden shadow-lg">
          <img
            src="/Medellin_2.jpg"
            alt="Medellín"
            className="w-full h-72 object-cover"
          />
        </div>

        {/* ---------- Título y Descripción ---------- */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-primary">Medellín</h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Medellín es una de las ciudades más innovadoras de América Latina.
            Rodeada de montañas, combina su gran cultura y hermosa naturaleza
            en un ambiente vibrante y acogedor.
          </p>
        </div>

        {/* ---------- Población ---------- */}
        <Card className="border-primary/30 shadow-md">
          <CardHeader>
            <CardTitle className="text-primary">Población</CardTitle>
          </CardHeader>

          <CardContent className="text-lg">
            <p>≈ 2.6 millones de habitantes</p>
          </CardContent>
        </Card>

        {/* ---------- Atractivos Turísticos ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-primary/30 shadow-sm">
            <CardHeader>
              <CardTitle className="text-primary">Parque Arví</CardTitle>
            </CardHeader>
            <CardContent>
              Un enorme parque natural perfecto para caminatas ecológicas,
              picnic y experiencias al aire libre rodeadas de naturaleza.
            </CardContent>
          </Card>

          <Card className="border-primary/30 shadow-sm">
            <CardHeader>
              <CardTitle className="text-primary">Comuna 13</CardTitle>
            </CardHeader>
            <CardContent>
              Famosa por su arte urbano, escaleras eléctricas y expresión
              cultural que cuenta la historia de transformación social.
            </CardContent>
          </Card>
        </div>

        {/* ---------- Botón Regresar ---------- */}
        <div className="flex justify-center pt-4">
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/80 text-white"
            asChild
          >
            <Link href="/">← Volver</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
