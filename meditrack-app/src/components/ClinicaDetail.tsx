import { useParams, Link } from 'react-router-dom'
import rawData from '../data.json'
import type { Clinica } from '../types/Clinica'

const allClinicas = rawData as Clinica[]

function ClinicaDetail() {
  const { id } = useParams<{ id: string }>()

  const clinica = allClinicas.find(p => p.id === Number(id))

  if (!clinica) {
    return (
        <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Clínica no encontrada.</p>
        <Link to="/">← Volver al listado</Link>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'Georgia, serif', minHeight: '100vh', background: '#f5f5f0' }}>
      <header style={{
        background: 'white',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #ddd'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.2rem' }}>
          <span style={{ color: '#2d6a4f' }}>Salud total</span> •
        </h1>
        <span style={{ color: '#888', fontSize: '0.85rem' }}>Portal de Gestión de Clínicas</span>
      </header>

            <main style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '36px' }}>
          <Link to="/" style={{ color: '#888', fontSize: '0.85rem', textDecoration: 'none' }}>
            ← Volver al listado
          </Link>

          <h2 style={{ margin: '16px 0 4px', fontSize: '2rem', color: '#1a1a1a' }}>
            {clinica.nombre}
          </h2>
          <p style={{ color: '#2d6a4f', fontWeight: 600, margin: '0 0 28px' }}>
            {clinica.ciudad}
          </p>

           <div style={{ display: 'flex', gap: '40px', marginBottom: '28px' }}>
            <div>
              <p style={{ margin: 0, fontSize: '0.7rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Capacidad
              </p>
              <p style={{ margin: '4px 0 0', fontSize: '1.4rem', fontWeight: 700 }}>
                {clinica.capacidad} pacientes/día
              </p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.7rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Estado actual
              </p>
              <p style={{ margin: '4px 0 0', fontSize: '1.4rem', fontWeight: 700 }}>
                {clinica.estado}
              </p>
            </div>
          </div>

          <div>
            <p style={{ fontWeight: 700, marginBottom: '8px' }}>Descripción de la Clínica</p>
            <p style={{ color: '#555', lineHeight: '1.6', margin: 0 }}>
              {clinica.descripcion}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ClinicaDetail