import { FaPlusCircle, FaBookOpen, FaEdit, FaTrashAlt } from 'react-icons/fa';

function Inicio() {
  return (
    <main className="contenedor">
      <section className="hero">
        <div className="hero-texto">

          <h1>Sistema de Gestión de Estudiantes</h1>

          <p>
            Aplicación web desarrollada para registrar, leer, actualizar
            y eliminar información académica de estudiantes.
          </p>
        </div>

        <div className="tarjetas-inicio">
          <div className="card-crud crear">
            <FaPlusCircle className="icono-card" size={50}/>
            <h3>Crear</h3>
            <p>Registrar estudiantes mediante un formulario completo.</p>
          </div>

          <div className="card-crud leer">
            <FaBookOpen className="icono-card" size={50}/>
            <h3>Leer</h3>
            <p>Visualizar todos los estudiantes registrados.</p>
          </div>

          <div className="card-crud actualizar">
            <FaEdit className="icono-card" size={50}/>
            <h3>Actualizar</h3>
            <p>Modificar información académica del estudiante.</p>
          </div>

          <div className="card-crud eliminar">
            <FaTrashAlt className="icono-card" size={50}/>
            <h3>Eliminar</h3>
            <p>Eliminar registros innecesarios del sistema.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;