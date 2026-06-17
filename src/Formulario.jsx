import { useState } from 'react'
import Formulario from './Formulario'
import Respuesta from './Respuesta'
import './App.css'

function App() {
  const [promedio, setPromedio] = useState("")

  let mensaje = ""
  let color = "black"

  if (promedio !== "") {
    const nota = parseFloat(promedio)
    if (nota >= 4.0) {
      mensaje = "Esta aprovado :D Bien!" 
      color = "green"
    } else {
      mensaje = "Esta reprobado :c, estudia mas!" 
      color = "red"
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Proyecto Promedios</h1>
      <hr />
      
      {/* Componente 1: Formulario */}
      <Formulario promedio={promedio} setPromedio={setPromedio} />
      
      <hr />
      
      {/* Componente 2: Mostrar) */}
      <Respuesta promedio={promedio} mensaje={mensaje} color={color} />
    </div>
  )
}

export default App