function Formulario({ promedio, setPromedio }) {
  return (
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
  )
}

export default Formulario