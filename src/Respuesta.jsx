import React from 'react'

function Respuesta({ promedio, mensaje, color }) {
  return (
    <div style={{ marginTop: '20px' }}>
      {promedio ? (
        <div>
          <p style={{ fontSize: '18px' }}>
            Su promedio es: <strong>{promedio}</strong>
          </p>
          <p style={{ 
            color: color, 
            fontSize: '20px', 
            fontWeight: 'bold',
            padding: '10px 20px',
            border: `2px solid ${color}`,
            borderRadius: '5px',
            display: 'inline-block'
          }}>
            {mensaje}
          </p>
        </div>
      ) : (
        <p style={{ color: 'gray', fontStyle: 'italic' }}>
          Ingresa un promedio...
        </p>
      )}
    </div>
  )
}

export default Respuesta