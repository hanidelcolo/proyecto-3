import { useState } from 'react'
import Respuesta from './Respuesta'
import './App.css'

function App() {
  const [promedio, setPromedio] = useState("")
  let mensaje = ""
  let color = "white"

  if (promedio !== "") {
    const nota = parseFloat(promedio)
    if (nota >= 4.0) {
      mensaje = "Aprobado"
      color = "green"
    } else {
      mensaje = "Reprobado"
      color = "red"
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* 1. Formulario */}
      <h2>1. Formulario</h2>
      <h1>Insertar promedios App.</h1>

      <div style={{ margin: '20px 0' }}>
        <label style={{ fontSize: '18px', marginRight: '10px' }}>Promedio:</label>
        <input
          type="number"
          step="0.1"
          min="1.0"
          max="7.0"
          value={promedio}
          onChange={(e) => setPromedio(e.target.value)}
          placeholder="Ej: 4.0"
          style={{ padding: '8px', fontSize: '16px', width: '100px' }}
        />
      </div>

      <hr />

      {/* 2. Mostrar promedio (Pasamos los datos al segundo componente) */}
      <Respuesta promedio={promedio} mensaje={mensaje} color={color} />
    </div>
  )
}

export default App
