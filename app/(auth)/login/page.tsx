import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/Button"

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Card className="w-[350px] shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-semibold">Iniciar Sesión</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email">Correo electrónico</Label>
            <Input id="email" type="email" placeholder="tucorreo@email.com" />
          </div>
          <div>
            <Label htmlFor="password">Contraseña</Label>
            <Input id="password" type="password" placeholder="********" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white transition-colors">
  Entrar
</Button>

          <p className="text-sm text-center text-gray-500">
            ¿No tienes cuenta? <a href="/register" className="text-rose-600 hover:underline font-medium">Regístrate</a>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
