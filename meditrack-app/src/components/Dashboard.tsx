import { useState } from 'react'
import { Link } from 'react-router-dom'
import rawData from '../data.json'
import type { Clinica } from '../types/Clinica'

const allClinicas = rawData as Clinica[]

function Dashboard() {
  const [clinicas] = useState<Clinica[]>(allClinicas)
  const [filter, setFilter] = useState<string>('Todos')

  const filtered = filter === 'Todos'
    ? clinicas
    : clinicas.filter(p => p.estado === filter)
    
    const statusColor: Record<string, string> = {
        Operativa: '#2d6a4f',
        Mantenimiento: '#b5451b',
        Cerrada: '#555',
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
      <h1 style={{ margin: 0, fontSize: '1.2rem', color: '#1a1a1a' }}>
        <span style={{ color: '#2d6a4f' }}>Salud Total</span> •
      </h1>
      <span style={{ color: '#888', fontSize: '0.85rem' }}>Portal de Gestión de Clínicas</span>
    </header>

<main style={{ padding: '32px', maxWidth: '1100px', margin: '0 auto' }}>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
    <h2 style={{ margin: 0, fontSize: '1.6rem' }}>Clínicas Registradas</h2>

    <select
      value={filter}
      onChange={e => setFilter(e.target.value)}
      style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '0.9rem' }}
    >
      <option value="Todos">Filtrar por estado</option>
      <option value="Operativa">Operativa</option>
      <option value="Mantenimiento">Mantenimiento</option>
      <option value="Cerrada">Cerrada</option>
    </select>
  </div>
    <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {filtered.map(clinicas => (
            <div key={clinicas.id} style={{
              background: '#d8e8d4',
              borderRadius: '12px',
              padding: '20px',
            }}>
              <span style={{
                background: 'white',
                color: statusColor[clinicas.estado],
                fontSize: '0.75rem',
                padding: '3px 10px',
                borderRadius: '20px',
                fontWeight: 600,
                display: 'inline-block',
                marginBottom: '10px'
              }}>
                {clinicas.estado}
              </span>

              <h3 style={{ margin: '0 0 4px', fontSize: '1rem', color: '#1a1a1a' }}>
                {clinicas.nombre}
              </h3>

              <p style={{ margin: '0 0 14px', fontSize: '0.85rem', color: '#555' }}>
                {clinicas.ciudad}
            </p>

              <Link
                to={`/clinica/${clinicas.id}`}
                style={{ color: '#2d6a4f', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}
              >
                Ver parámetros técnicos →
              </Link>
            </div>
          ))}
        </div>
    </main>
  </div>
)
    
}

export default Dashboard