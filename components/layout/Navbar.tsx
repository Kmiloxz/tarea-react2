"use client"

import * as React from "react"
import Link from "next/link"
import { CircleCheckIcon, CircleHelpIcon, CircleIcon, SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/Button"


export function Navbar() {
  const isMobile = useIsMobile()

  return (
    <nav className="w-full bg-background shadow-md py-4">
    <div className="flex items-center justify-between w-full px-4">
      {/* --- Menú principal --- */}
      <NavigationMenu viewport={isMobile}>
        <NavigationMenuList className="flex-wrap">
          <NavigationMenuItem className="z-1">
            <NavigationMenuTrigger>Inicio</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-3">
                  <NavigationMenuLink asChild>
                    <Link
                      className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                      href="/"
                    >
                      <div className="mb-2 text-lg font-medium sm:mt-4">
                        Explora360
                      </div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Una página sencilla y atractiva donde podrás descubrir los mejores lugares turísticos de Colombia.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <ListItem href="/" title="Introducción">
                  Queremos inspirarte a conocer el mundo. Descubre lugares increíbles, desde rincones escondidos hasta destinos famosos, todo en un solo lugar.
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem className="z-1">
            <NavigationMenuTrigger>Lugares</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-4">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="/Ciudades/Medellin">
                      <div className="font-medium">Medellin🏙️</div>
                      <div className="text-muted-foreground">
                        La ciudad de la eterna primavera, famosa por su clima, innovación y cultura paisa
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="/Ciudades/Cartagena">
                      <div className="font-medium">Cartagena🌴</div>
                      <div className="text-muted-foreground">
                        Ciudad amurallada frente al mar Caribe, llena de historia, color y encanto colonial.
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="/Ciudades/Bogota">
                      <div className="font-medium">Bogotá 🌆</div>
                      <div className="text-muted-foreground">
                        Capital vibrante, centro cultural y gastronómico rodeado de montañas.
                      </div>
                    </Link>
                  </NavigationMenuLink>

                  <NavigationMenuLink asChild>
                    <Link href="/Ciudades/Barranquilla">
                      <div className="font-medium">Barranquilla🏝️</div>
                      <div className="text-muted-foreground">
                        Isla paradisíaca, con playas turquesa y arrecifes de coral.
                      </div>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem className="z-1">
            <NavigationMenuTrigger>Contenido</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-4">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="/Comentarios">COMENTARIOS</Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="/products">PRODUCTOS</Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem className="z-1">
            <NavigationMenuTrigger>Ayuda</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-4">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="/Ayuda" className="flex-row items-center gap-2">
                      <CircleHelpIcon />
                      PQRS
                    </Link>
                  </NavigationMenuLink>
                 
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <ul>
            <div className="grid w-full max-w-sm gap-6">
              <InputGroup>
                <InputGroupInput placeholder="Buscar..." />
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </ul>
        </NavigationMenuList>
      </NavigationMenu>

      {/* --- Botón de Login rojo (a la derecha) --- */}
      <Link href="/login">
  <Button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-md ml-4 transition-colors">
    Login
  </Button>
</Link>

    </div>
    </nav>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}
