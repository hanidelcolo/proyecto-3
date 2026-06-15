import React from 'react'
const Respuesta = ({ promedio, mensaje, color }) => {
  return (
    <div style={{ marginTop: '20px', fontSize: '18px' }}>
      <p>Promedio ingresado: <strong>{promedio || '---'}</strong></p>
      <p style={{ color }}>{mensaje || 'Ingresa un promedio válido'}</p>
    </div>
  )
}

export default Respuesta
