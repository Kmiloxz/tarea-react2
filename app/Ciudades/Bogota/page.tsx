import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import next from "next";
import Link from "next/link";

export default function Bogota() {
  return (


    <div className="min-h-screen bg-[#f5ecd8] text-[#3b2f2f] p-8 font-serif
                    bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]">

      {/* Header estilo periódico */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold tracking-widest border-b-4 border-[#3b2f2f] pb-2">
          BOGOTÁ
        </h1>
         
        <p className="italic mt-3 text-lg opacity-80">
          Población aproximada: 7.9 millones de habitantes
        </p> 

         <h1 className="text-center">👇</h1>
      </header>

      {/* Imagen principal */}
      <div className="w-full flex justify-center mb-10">
       <img
  src="https://img.static-kl.com/images/media/92920BE9-2C5B-425F-9843732EB24D0A2D"
  alt="Bogotá panorámica"
  className="w-full max-w-3xl rounded shadow-[0_0_20px_rgba(0,0,0,0.3)] border-4 border-[#3b2f2f] grayscale hover:grayscale-0 transition-all duration-700"
/>


      </div>

      {/* Descripción vintage */}
      <section className="max-w-3xl mx-auto mb-12 text-lg leading-relaxed bg-[#f9f1dd]
                          p-6 border border-[#3b2f2f] shadow-inner">
        <p>
          Bogotá, capital de Colombia, es una ciudad con alma histórica y un aire
          andino que la hace única. Entre arquitectura colonial, museos emblemáticos
          y sus montañas guardianas, la ciudad mezcla tradición y modernidad con un
          encanto propio.
        </p>
      </section>

      {/* Tarjetas estilo postal antigua */}
      <section className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

        <Card className="bg-[#f7e9c7] border-2 border-[#3b2f2f] shadow-md rounded-none">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Cerro de Monserrate</CardTitle>
          </CardHeader>
          <CardContent className="text-md leading-relaxed">
            Icono de Bogotá, con un santuario en la cima a más de 3.000 metros.  
            Ofrece vistas panorámicas de toda la ciudad y senderos rodeados de naturaleza.
          </CardContent>
        </Card>

        <Card className="bg-[#f7e9c7] border-2 border-[#3b2f2f] shadow-md rounded-none">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Museo del Oro</CardTitle>
          </CardHeader>
          <CardContent className="text-md leading-relaxed">
            Considerado uno de los museos más importantes de América Latina.  
            Exhibe la mayor colección de orfebrería prehispánica del mundo.
          </CardContent>
        </Card>

      </section>

      {/* Enlace volver */}
      <div className="flex justify-center mt-14">
        <Link href="/">
          <Button
            variant="outline"
            className="border-2 border-[#3b2f2f] bg-[#f7e9c7] text-[#3b2f2f]
                       hover:bg-[#e8d7b5] hover:border-[#2a1f1f] font-serif text-lg px-6">
            ← Volver
          </Button>
        </Link>
      </div>
    </div>
    
  );
}
