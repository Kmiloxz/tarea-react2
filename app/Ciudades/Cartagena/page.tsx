import "./estilos_2.css"
import "./estilos_2-2.css"
import Link from "next/link"

export default function CartagenaPage() {
  return (
    <div className="pagina-cartagena">
      <div className="cartagena-container">
        {/* Imagen principal */}
        <div
          className="hero"
          style={{
            backgroundImage:
              "url('https://cdn.getyourguide.com/img/location/5cced3a1a6f81.jpeg/88.jpg')",
          }}
        >
          <h1 className="hero-title">Cartagena de Indias</h1>
        </div>

        {/* Título */}
        <h2 className="section-title">Atractivos Turísticos</h2>

        {/* Tarjetas de contenido */}
        <div className="cards">
          {/* Ciudad Amurallada */}
          <div className="card">
            <img
              src="https://i0.wp.com/revistaprimetime.com/wp-content/uploads/2019/06/CortesiaClarin2-e1561161024727.jpg?fit=1024%2C584&ssl=1"
              alt="Ciudad Amurallada"
            />
            <h3>Ciudad Amurallada</h3>
            <p>
              Patrimonio de la Humanidad, famosa por sus calles coloniales,
              murallas históricas y arquitectura colorida. Es el corazón
              cultural y turístico de la ciudad.
            </p>
          </div>

          {/* Castillo San Felipe */}
          <div className="card">
            <img
              src="https://th.bing.com/th/id/R.8607c6fb34492fe11a11946106be8404?rik=EW%2bgOzKLcA3KPg&pid=ImgRaw&r=0"
              alt="Castillo San Felipe"
            />
            <h3>Castillo San Felipe de Barajas</h3>
            <p>
              La fortaleza militar más imponente construida en América por los
              españoles. Sus túneles, vistas y estructura lo hacen un sitio
              imprescindible.
            </p>
          </div>
        </div>

        {/* Enlace para volver */}
        <Link className="back-link" href="/">
          ← Volver
        </Link>
      </div>
    </div>
  )
}
