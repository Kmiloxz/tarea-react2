import type { Metadata } from "next"
import "./globals.css"
import { Acme } from "next/font/google"   // 👈 importa la fuente que quieras
import { Navbar } from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

// Configura la fuente
const acme = Acme({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
})

// Metadata opcional
export const metadata: Metadata = {
  title: "Explora 360° Colombia",
  description: "Viajes y experiencias turísticas en Colombia",
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={acme.className}>
        <Navbar/>
        {children}
        <Footer />
      </body>
    </html>
  )
}
