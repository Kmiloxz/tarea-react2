import React from "react"
import Link from "next/link"
import "./estiloxx.css"

export default function Barranquilla() {
  return (
    <div className="pagina-ciudad">
      <div className="container">
        <header>
          <h1>BARRANQUILLA</h1>
          <p>Población aproximada: 1.2 millones de habitantes</p>
        </header>

        <img
          src="https://th.bing.com/th/id/R.68389f234a8834c56cc78585cb50e8ec?rik=7HnqiRCU89h8wA&pid=ImgRaw&r=0"
          alt="Vista panorámica de Barranquilla"
          className="main-image"
        />

        <section className="description">
          Barranquilla es una ciudad portuaria y cosmopolita, reconocida por su
          Carnaval y su cercanía con el mar Caribe, que le da una identidad
          vibrante y cálida.
        </section>

        <section className="cards-container">
          <article className="card">
            <h3>El Malecón</h3>
            <p>
              Un paseo frente al río Magdalena, con vistas impresionantes y
              espacios recreativos para toda la familia.
            </p>
          </article>

          <article className="card">
            <h3>Carnaval de Barranquilla</h3>
            <p>
              Una de las fiestas culturales más grandes y coloridas de Colombia,
              declarada Patrimonio Oral e Intangible de la Humanidad.
            </p>
          </article>
        </section>

        <Link href="/" className="button">
          ← Volver 
        </Link>
      </div>
    </div>
  )
}
