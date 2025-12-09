import { NextResponse } from "next/server"


// 🧩 Datos de ejemplo (simulan una base de datos temporal)
const products = [
  { id: "1", name: "Producto 1", description: "Descripción del producto 1", price: 100 },
  { id: "2", name: "Producto 2", description: "Descripción del producto 2", price: 200 },
]

// GET
export async function GET() {
  return NextResponse.json(products)
}

// POST
export async function POST(request: Request) {
  const newProduct = await request.json()
  newProduct.id = String(products.length + 1)
  products.push(newProduct)
  return NextResponse.json({ message: "Producto creado", product: newProduct }, { status: 201 })
}

// PUT
export async function PUT(request: Request) {
  const updatedProduct = await request.json()
  const index = products.findIndex((p) => p.id === updatedProduct.id)

  if (index === -1) {
    return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 })
  }

  products[index] = { ...products[index], ...updatedProduct }
  return NextResponse.json({ message: "Producto actualizado", product: products[index] })
}

//DELETE 
export async function DELETE(request: Request) {
  const { id } = await request.json()
  const index = products.findIndex((p) => p.id === id)

  if (index === -1) {
    return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 })
  }

  products.splice(index, 1)
  return NextResponse.json({ message: "Producto eliminado" })
}
