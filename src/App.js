import React, { useRef, useState } from 'react';

function App() {
  // useRef para acceder a los valores de los inputs
  const nombreRef = useRef(null);
  const cedulaRef = useRef(null);

  // Estado para mostrar los datos capturados
  const [datosCapturados, setDatosCapturados] = useState(null);
  const [errores, setErrores] = useState({});

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Obtener valores usando useRef
    const nombre = nombreRef.current.value;
    const cedula = cedulaRef.current.value;

    // Validación básica
    const nuevosErrores = {};

    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    }

    if (!cedula.trim()) {
      nuevosErrores.cedula = 'La cédula es requerida';
    } else if (!/^\d+$/.test(cedula)) {
      nuevosErrores.cedula = 'La cédula solo debe contener números';
    }

    setErrores(nuevosErrores);

    // Si no hay errores, mostrar los datos
    if (Object.keys(nuevosErrores).length === 0) {
      setDatosCapturados({
        nombre: nombre.trim(),
        cedula: cedula.trim()
      });

      // Mostrar en consola los valores obtenidos con useRef
      console.log('=== Valores obtenidos con useRef ===');
      console.log('Nombre:', nombreRef.current.value);
      console.log('Cédula:', cedulaRef.current.value);
    }
  };

  // Función para limpiar el formulario
  const handleLimpiar = () => {
    nombreRef.current.value = '';
    cedulaRef.current.value = '';
    setDatosCapturados(null);
    setErrores({});
    nombreRef.current.focus();
  };

  return (
    <div className="container">
      <h1>📝 Formulario con useRef</h1>
      <p className="subtitle">Los valores se obtienen directamente del DOM usando useRef</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre Completo:</label>
          <input
            type="text"
            id="nombre"
            ref={nombreRef}
            placeholder="Ingresa tu nombre"
          />
          {errores.nombre && <p className="error">{errores.nombre}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="cedula">Cédula:</label>
          <input
            type="text"
            id="cedula"
            ref={cedulaRef}
            placeholder="Ingresa tu cédula"
          />
          {errores.cedula && <p className="error">{errores.cedula}</p>}
        </div>

        <button type="submit" className="btn-submit">
          Obtener Valores
        </button>

        <button
          type="button"
          className="btn-submit"
          style={{ 
            background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)',
            marginTop: '10px'
          }}
          onClick={handleLimpiar}
        >
          Limpiar Formulario
        </button>
      </form>

      {datosCapturados && (
        <div className="resultado">
          <h3>✅ Datos capturados con useRef:</h3>
          <p><strong>Nombre:</strong> {datosCapturados.nombre}</p>
          <p><strong>Cédula:</strong> {datosCapturados.cedula}</p>
        </div>
      )}
    </div>
  );
}

export default App;
