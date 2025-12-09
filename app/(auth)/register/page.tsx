"use client"

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/Button"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-rose-50 to-rose-100">
      <Card className="w-[350px] shadow-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-semibold text-gray-800">
            Crear cuenta
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Nombre completo</Label>
            <Input
              id="name"
              type="text"
              placeholder="Tu nombre completo"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="email">Correo electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="tucorreo@email.com"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              placeholder="********"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="********"
              className="mt-1"
            />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-3">
          <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white transition-colors">
            Registrarse
          </Button>

          <p className="text-sm text-center text-gray-500">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-rose-600 hover:underline font-medium">
              Inicia sesión
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
